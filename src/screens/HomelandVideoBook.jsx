/**
 * HomelandVideoBook.jsx — أحب وطني / المقطع 5
 *
 * IDENTICAL architecture to VideoBook.jsx (القراءة - مدينتنا).
 * Video : Video5.mp4
 * Audio : video's own audio track (unmuted by default).
 *         If the video is silent, TTS is triggered from user-gesture handlers.
 *
 * Text (exact narration):
 *   S1: أَحْتَرِمُ الْكَبِيرَ فِي الْبَيْتِ، فِي الْمَدْرَسَةِ وَفِي الشَّارِعِ.
 *   S2: أَنَا طِفْلٌ مُؤَدَّبٌ أَحْتَرِمُ الْكَبِيرَ.
 *
 * 17 words. Duration detected at runtime via onLoadedMetadata.
 * Estimated timestamps assume ~10 s total (same length as other videos).
 *
 * Sync: RAF reads video.currentTime @ 60 fps → instant highlight.
 * No CSS transitions on words. No onTimeUpdate.
 */
import { useState, useEffect, useRef, useCallback, useReducer } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// Timestamps estimated for ~10 s video.
// S1 (11 words): 0.0 – 5.8 s   (~0.53 s/word)
// S2 ( 6 words): 6.2 – 9.8 s   (~0.60 s/word)
// ─────────────────────────────────────────────────────────────────────────────
const WORDS = [
  // S1
  { id: "w1",  sid: "s1", w: "أَحْتَرِمُ",    t: 0.0  },
  { id: "w2",  sid: "s1", w: "الْكَبِيرَ",    t: 0.7  },
  { id: "w3",  sid: "s1", w: "فِي",            t: 1.4  },
  { id: "w4",  sid: "s1", w: "الْبَيْتِ",     t: 1.8  },
  { id: "w5",  sid: "s1", w: "فِي",            t: 2.5  },
  { id: "w6",  sid: "s1", w: "الْمَدْرَسَةِ", t: 2.9  },
  { id: "w7",  sid: "s1", w: "وَفِي",          t: 3.7  },
  { id: "w8",  sid: "s1", w: "الشَّارِعِ",    t: 4.2  },
  // S2
  { id: "w9",  sid: "s2", w: "أَنَا",          t: 5.3  },
  { id: "w10", sid: "s2", w: "طِفْلٌ",         t: 5.8  },
  { id: "w11", sid: "s2", w: "مُؤَدَّبٌ",     t: 6.4  },
  { id: "w12", sid: "s2", w: "أَحْتَرِمُ",    t: 7.2  },
  { id: "w13", sid: "s2", w: "الْكَبِيرَ",    t: 8.0  },
];

const SENTENCES = [
  { id: "s1", t: 0.0, tts: "أحترم الكبير في البيت، في المدرسة وفي الشارع." },
  { id: "s2", t: 5.3, tts: "أنا طفل مؤدب أحترم الكبير." },
];

const VIDEO_SRC = "/Video5.mp4";

// ─────────────────────────────────────────────────────────────────────────────
// TTS helpers — only called from user-gesture handlers (browser policy)
// ─────────────────────────────────────────────────────────────────────────────
let _arVoice = null;
function getArVoice() {
  if (_arVoice) return _arVoice;
  const vs = window.speechSynthesis?.getVoices() ?? [];
  _arVoice = vs.find(v => v.lang === "ar-SA")
          || vs.find(v => v.lang === "ar-EG")
          || vs.find(v => v.lang.startsWith("ar"))
          || null;
  return _arVoice;
}
function ttsSpeak(text) {
  if (!text || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u  = new SpeechSynthesisUtterance(text);
  u.lang   = "ar-SA"; u.rate = 0.82; u.pitch = 1.05; u.volume = 1.0;
  const v  = getArVoice(); if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}
function ttsStop() { window.speechSynthesis?.cancel(); }
// Preload voices
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => { _arVoice = null; getArVoice(); };
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────
const isTouch = () =>
  typeof window !== "undefined" &&
  ("ontouchstart" in window || navigator.maxTouchPoints > 0);

function getActiveWordId(t) {
  let best = null;
  for (const w of WORDS) if (w.t <= t) best = w.id;
  return best;
}
function getActiveSentId(t) {
  let best = null;
  for (const s of SENTENCES) if (s.t <= t) best = s.id;
  return best;
}
function sentenceAt(t) {
  let best = null;
  for (const s of SENTENCES) if (s.t <= t) best = s;
  return best;
}

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveWord  — identical to VideoBook
// ─────────────────────────────────────────────────────────────────────────────
function InteractiveWord({ word, isActive, onSeek }) {
  const touch = isTouch();
  const fire  = useCallback((e) => {
    if (touch) e.preventDefault();
    onSeek(word.t);
  }, [touch, onSeek, word.t]);

  return (
    <span
      onMouseEnter={!touch ? fire : undefined}
      onTouchStart={touch  ? fire : undefined}
      onClick={fire}
      style={{
        display: "inline-block", cursor: "pointer",
        padding: "5px 9px", borderRadius: 10, margin: "3px 4px",
        fontFamily: "'Cairo','Segoe UI',sans-serif",
        fontSize: 22, fontWeight: isActive ? 900 : 600, lineHeight: 1.5,
        background: isActive ? C.navy : "rgba(0,0,0,0.04)",
        color:      isActive ? C.white : C.text,
        transform:  isActive ? "scale(1.1)" : "scale(1)",
        boxShadow:  isActive ? "0 3px 14px rgba(13,45,107,0.4)" : "none",
        userSelect: "none", WebkitTouchCallout: "none",
      }}
    >{word.w}</span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveSentence  — identical to VideoBook
// ─────────────────────────────────────────────────────────────────────────────
function InteractiveSentence({ sent, activeWordId, activeSentId, onSeek }) {
  const touch     = isTouch();
  const isActive  = activeSentId === sent.id;
  const sentWords = WORDS.filter(w => w.sid === sent.id);

  const fire = useCallback((e) => {
    if (touch) e.preventDefault();
    onSeek(sent.t);
  }, [touch, onSeek, sent.t]);

  return (
    <div
      onMouseEnter={!touch ? fire : undefined}
      onTouchStart={touch  ? fire : undefined}
      onClick={fire}
      style={{
        padding: "14px 16px", borderRadius: 14, cursor: "pointer",
        background: isActive ? `${C.teal}12` : "#FAFBFD",
        border: `2px solid ${isActive ? C.teal : "#E2E8F0"}`,
        boxShadow: isActive ? "0 4px 16px rgba(0,168,150,0.15)" : "0 1px 4px rgba(0,0,0,0.05)",
        userSelect: "none", WebkitTouchCallout: "none",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", direction: "rtl", alignItems: "center" }}>
        {sentWords.map(wObj => (
          <InteractiveWord key={wObj.id} word={wObj}
            isActive={activeWordId === wObj.id} onSeek={onSeek} />
        ))}
      </div>
      {isActive && (
        <div style={{ marginTop: 5, fontSize: 11, color: C.teal,
          fontFamily: "'Cairo','Segoe UI',sans-serif",
          display: "flex", alignItems: "center", gap: 4 }}>
          <span>▶</span> جارٍ التشغيل
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export function HomelandVideoBook({ onBack }) {
  const videoRef        = useRef(null);
  const rafRef          = useRef(null);
  const activeWordIdRef = useRef(null);
  const activeSentIdRef = useRef(null);
  const silentRef       = useRef(false); // detected at runtime

  const [playing,    setPlaying]    = useState(false);
  const [muted,      setMuted]      = useState(false);
  const [duration,   setDuration]   = useState(10);
  const [videoError, setVideoError] = useState(false);
  const [, forceUpdate]             = useReducer(n => n + 1, 0);

  // ── RAF highlight loop ───────────────────────────────────────────────────
  useEffect(() => {
    function tick() {
      const v = videoRef.current;
      if (v) {
        const t   = v.currentTime;
        const wid = getActiveWordId(t);
        const sid = getActiveSentId(t);
        if (wid !== activeWordIdRef.current || sid !== activeSentIdRef.current) {
          activeWordIdRef.current = wid;
          activeSentIdRef.current = sid;
          forceUpdate();
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Detect silent video: if no audio tracks, set silentRef
  const onLoadedMetadata = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    setDuration(v.duration);
    // audioTracks API (not universal, but works on Chrome/Edge)
    if (v.audioTracks && v.audioTracks.length === 0) silentRef.current = true;
  }, []);

  // ── onSeek — direct DOM write (identical to VideoBook) ───────────────────
  const onSeek = useCallback((t) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(t, v.duration || duration));
    const p = v.play(); if (p?.catch) p.catch(() => {});
    setPlaying(true);
    // If video is silent → speak the sentence (user-gesture context via click/hover)
    if (silentRef.current) {
      const s = sentenceAt(t); if (s) ttsSpeak(s.tts);
    }
  }, [duration]);

  // ── ▶/⏸ toggle ───────────────────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play(); if (p?.catch) p.catch(() => {});
      setPlaying(true);
      // If silent: speak full text from current position
      if (silentRef.current) {
        const s = sentenceAt(v.currentTime);
        if (s) ttsSpeak(
          SENTENCES.slice(SENTENCES.indexOf(s)).map(x => x.tts).join(" ")
        );
      }
    } else {
      v.pause();
      if (silentRef.current) ttsStop();
      setPlaying(false);
    }
  }, []);

  // ── ↺ reset ───────────────────────────────────────────────────────────────
  const handleReset = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause(); v.currentTime = 0;
    if (silentRef.current) ttsStop();
    activeWordIdRef.current = null;
    activeSentIdRef.current = null;
    setPlaying(false);
    forceUpdate();
  }, []);

  // ── scrub ─────────────────────────────────────────────────────────────────
  const handleScrub = useCallback((e) => {
    const v = videoRef.current; if (!v || !duration) return;
    const rect  = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio * duration);
  }, [duration, onSeek]);

  useEffect(() => () => { cancelAnimationFrame(rafRef.current); ttsStop(); }, []);

  const pct    = () => videoRef.current && duration ? (videoRef.current.currentTime / duration) * 100 : 0;
  const fmt    = s  => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
  const curFmt = () => videoRef.current ? fmt(videoRef.current.currentTime) : "0:00";

  return (
    <div style={{ ...S.screen, paddingBottom: 40 }}>

      <Header
        title="أحب وطني - المقطع 5"
        onBack={() => {
          cancelAnimationFrame(rafRef.current);
          if (videoRef.current) videoRef.current.pause();
          ttsStop();
          onBack();
        }}
        right={
          <span style={{ fontSize: 11, background: "rgba(0,168,150,0.3)", padding: "3px 9px", borderRadius: 8, color: "#90EFE7" }}>
            تفاعلي 🎬
          </span>
        }
      />

      <div style={{ padding: "14px 14px 28px" }}>

        {/* Section label */}
        <div style={{ fontSize: 15, fontWeight: 800, color: C.navy, fontFamily: "'Cairo','Segoe UI',sans-serif", marginBottom: 10, textAlign: "right", display: "flex", alignItems: "center", gap: 6 }}>
          <span>🇩🇿</span> أحب وطني
        </div>

        {/* VIDEO */}
        <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 28px rgba(13,45,107,0.22)", position: "relative", background: "#000" }}>
          {videoError ? (
            <div style={{ height: 200, background: "linear-gradient(135deg,#006233,#D21034)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div style={{ fontSize: 48 }}>🇩🇿</div>
              <div style={{ color: "#fff", fontSize: 13, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>أحب وطني — احترم الكبير</div>
            </div>
          ) : (
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              style={{ width: "100%", display: "block", maxHeight: 220, objectFit: "cover" }}
              onLoadedMetadata={onLoadedMetadata}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false); ttsStop();
                activeWordIdRef.current = null; activeSentIdRef.current = null;
                forceUpdate();
              }}
              onError={() => setVideoError(true)}
              playsInline
              muted={muted}
            />
          )}

          {!playing && !videoError && (
            <div onClick={togglePlay} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "rgba(0,0,0,0.18)" }}>
              <div style={{ width: 58, height: 58, borderRadius: "50%", background: "rgba(0,168,150,0.92)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>▶</div>
            </div>
          )}

          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "rgba(0,0,0,0.3)" }}>
            <div style={{ height: "100%", width: `${pct()}%`, background: C.teal }} />
          </div>
        </div>

        {/* SCRUB BAR */}
        <div style={{ margin: "7px 0 4px", cursor: "pointer", padding: "3px 0" }} onClick={handleScrub}>
          <div style={{ height: 5, background: C.gray1, borderRadius: 3 }}>
            <div style={{ height: "100%", width: `${pct()}%`, background: `linear-gradient(90deg,${C.teal},${C.navy})`, borderRadius: 3 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3, fontSize: 10, color: C.gray3, fontFamily: "monospace" }}>
            <span>{curFmt()}</span><span>{fmt(duration)}</span>
          </div>
        </div>

        {/* CONTROLS */}
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          <button onClick={togglePlay} style={{ flex: 2, background: playing ? C.navy : C.teal, color: C.white, border: "none", borderRadius: 10, padding: "10px 0", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
            {playing ? "⏸ إيقاف" : "▶ تشغيل"}
          </button>
          <button onClick={handleReset} style={{ flex: 1, background: C.gray1, color: C.navy, border: "none", borderRadius: 10, padding: "10px 0", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
            ↺ إعادة
          </button>
          <button onClick={() => setMuted(m => !m)} style={{ flex: 1, background: muted ? "#FCE4EC" : C.gray1, color: muted ? C.red : C.navy, border: "none", borderRadius: 10, padding: "10px 0", fontSize: 18, cursor: "pointer" }}>
            {muted ? "🔇" : "🔊"}
          </button>
        </div>

        {/* INTERACTIVE SENTENCES */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SENTENCES.map(sent => (
            <InteractiveSentence
              key={sent.id}
              sent={sent}
              activeWordId={activeWordIdRef.current}
              activeSentId={activeSentIdRef.current}
              onSeek={onSeek}
            />
          ))}
        </div>

        {/* Patriotic card */}
        <div style={{ marginTop: 16, background: "linear-gradient(135deg,#006233,#D21034)", borderRadius: 16, padding: "18px 20px", textAlign: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🇩🇿</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", fontFamily: "'Cairo','Segoe UI',sans-serif" }}>الجزائر وطني الحبيب</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", fontFamily: "'Cairo','Segoe UI',sans-serif", marginTop: 6 }}>نحترم كبارنا ونحب وطننا</div>
        </div>

      </div>
    </div>
  );
}
