/**
 * ReligionVideoBook.jsx — أحب ديني / اتعاون مع غيري / المقطع 5
 *
 * IDENTICAL architecture to VideoBook.jsx (القراءة - مدينتنا).
 * Video: video4.mp4 — duration: 10.006 s (confirmed from mp4 moov/mvhd)
 * Audio: comes directly from video4.mp4 (not muted, no TTS).
 *
 * Text (in order spoken in the video):
 *   S1: أَتَعَاوَنُ مَعَ غَيْرِي.
 *   S2: التَّعَاوُنُ يَنْشُرُ الْمَحَبَّةَ بَيْنَ النَّاسِ.
 *   S3: فِي التَّعَاوُنِ أَجْرٌ عَظِيمٌ.
 *   S4: قَالَ اللَّهُ تَعَالَى: ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى
 *       وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾
 *
 * 18 words across 10.006 s ≈ 0.56 s per word.
 * Distribution:
 *   S1  0.0 – 1.8s   (3 words)
 *   S2  2.0 – 4.6s   (5 words)
 *   S3  4.8 – 6.4s   (4 words)
 *   S4  6.6 – 10.0s  (6 word-groups)
 *
 * Sync: requestAnimationFrame reads video.currentTime @ 60 fps.
 * No onTimeUpdate, no CSS transitions on highlight — zero lag.
 */
import { useState, useEffect, useRef, useCallback, useReducer } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

// ─────────────────────────────────────────────────────────────────────────────
// DATA  — fully vowelized text, 4 sentences, 21 words across 10.006 s
// ─────────────────────────────────────────────────────────────────────────────
const VIDEO_SRC      = "/video4.mp4";
const VIDEO_DURATION = 10.006;

const WORDS = [
  // S1 — أَتَعَاوَنُ مَعَ غَيْرِي
  { id: "w1",  sid: "s1", w: "أَتَعَاوَنُ",                           t: 0.0  },
  { id: "w2",  sid: "s1", w: "مَعَ",                                    t: 0.8  },
  { id: "w3",  sid: "s1", w: "غَيْرِي.",                                t: 1.3  },
  // S2 — التَّعَاوُنُ يَنْشُرُ الْمَحَبَّةَ بَيْنَ النَّاسِ
  { id: "w4",  sid: "s2", w: "التَّعَاوُنُ",                           t: 2.0  },
  { id: "w5",  sid: "s2", w: "يَنْشُرُ",                               t: 2.7  },
  { id: "w6",  sid: "s2", w: "الْمَحَبَّةَ",                           t: 3.2  },
  { id: "w7",  sid: "s2", w: "بَيْنَ",                                  t: 3.8  },
  { id: "w8",  sid: "s2", w: "النَّاسِ.",                               t: 4.2  },
  // S3 — فِي التَّعَاوُنِ أَجْرٌ عَظِيمٌ
  { id: "w9",  sid: "s3", w: "فِي",                                     t: 4.8  },
  { id: "w10", sid: "s3", w: "التَّعَاوُنِ",                           t: 5.2  },
  { id: "w11", sid: "s3", w: "أَجْرٌ",                                  t: 5.8  },
  { id: "w12", sid: "s3", w: "عَظِيمٌ.",                                t: 6.3  },
  // S4 — قَالَ اللَّهُ تَعَالَى + الآية
  { id: "w13", sid: "s4", w: "قَالَ",                                   t: 6.7  },
  { id: "w14", sid: "s4", w: "اللَّهُ",                                 t: 7.0  },
  { id: "w15", sid: "s4", w: "تَعَالَى:",                               t: 7.3  },
  { id: "w16", sid: "s4", w: "﴿وَتَعَاوَنُوا",                         t: 7.6  },
  { id: "w17", sid: "s4", w: "عَلَى الْبِرِّ",                         t: 8.0  },
  { id: "w18", sid: "s4", w: "وَالتَّقْوَى",                           t: 8.4  },
  { id: "w19", sid: "s4", w: "وَلَا تَعَاوَنُوا",                      t: 8.8  },
  { id: "w20", sid: "s4", w: "عَلَى الْإِثْمِ",                        t: 9.2  },
  { id: "w21", sid: "s4", w: "وَالْعُدْوَانِ﴾",                        t: 9.6  },
];

const SENTENCES = [
  { id: "s1", t: 0.0, tts: "أَتَعَاوَنُ مَعَ غَيْرِي." },
  { id: "s2", t: 2.0, tts: "التَّعَاوُنُ يَنْشُرُ الْمَحَبَّةَ بَيْنَ النَّاسِ." },
  { id: "s3", t: 4.8, tts: "فِي التَّعَاوُنِ أَجْرٌ عَظِيمٌ." },
  { id: "s4", t: 6.7, tts: "قَالَ اللَّهُ تَعَالَى: وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ." },
];

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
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

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveWord  (identical to VideoBook)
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
        display: "inline-block",
        cursor: "pointer",
        padding: "5px 9px",
        borderRadius: 10,
        margin: "3px 4px",
        fontFamily: "'Cairo','Segoe UI',sans-serif",
        fontSize: 22,
        fontWeight: isActive ? 900 : 600,
        lineHeight: 1.5,
        background: isActive ? C.navy : "rgba(0,0,0,0.04)",
        color:      isActive ? C.white : C.text,
        transform:  isActive ? "scale(1.1)" : "scale(1)",
        boxShadow:  isActive ? "0 3px 14px rgba(13,45,107,0.4)" : "none",
        userSelect: "none",
        WebkitTouchCallout: "none",
      }}
    >
      {word.w}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveSentence  (identical to VideoBook)
// ─────────────────────────────────────────────────────────────────────────────
function InteractiveSentence({ sent, activeWordId, activeSentId, onSeek }) {
  const touch     = isTouch();
  const isActive  = activeSentId === sent.id;
  const sentWords = WORDS.filter((w) => w.sid === sent.id);

  const fireSentence = useCallback((e) => {
    if (touch) e.preventDefault();
    onSeek(sent.t);
  }, [touch, onSeek, sent.t]);

  return (
    <div
      onMouseEnter={!touch ? fireSentence : undefined}
      onTouchStart={touch  ? fireSentence : undefined}
      onClick={fireSentence}
      style={{
        padding: "14px 16px",
        borderRadius: 14,
        cursor: "pointer",
        background: isActive ? `${C.teal}12` : "#FAFBFD",
        border: `2px solid ${isActive ? C.teal : "#E2E8F0"}`,
        boxShadow: isActive ? "0 4px 16px rgba(0,168,150,0.15)" : "0 1px 4px rgba(0,0,0,0.05)",
        userSelect: "none",
        WebkitTouchCallout: "none",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", direction: "rtl", alignItems: "center" }}>
        {sentWords.map((wObj) => (
          <InteractiveWord
            key={wObj.id}
            word={wObj}
            isActive={activeWordId === wObj.id}
            onSeek={onSeek}
          />
        ))}
      </div>
      {isActive && (
        <div style={{ marginTop: 5, fontSize: 11, color: C.teal, fontFamily: "'Cairo','Segoe UI',sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
          <span>▶</span> جارٍ التشغيل
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export function ReligionVideoBook({ onBack }) {
  const videoRef = useRef(null);
  const rafRef   = useRef(null);

  const [playing,    setPlaying]    = useState(false);
  const [muted,      setMuted]      = useState(false);
  const [duration,   setDuration]   = useState(VIDEO_DURATION);
  const [videoError, setVideoError] = useState(false);

  const activeWordIdRef = useRef(null);
  const activeSentIdRef = useRef(null);
  const [, forceUpdate] = useReducer((n) => n + 1, 0);

  // ── 60 fps highlight loop — reads DOM directly, no setState in hot path ──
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

  const onLoadedMetadata = useCallback(() => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  }, []);

  // ── onSeek — zero lag: direct DOM write ──────────────────────────────────
  const onSeek = useCallback((t) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.max(0, Math.min(t, v.duration || VIDEO_DURATION));
    const p = v.play();
    if (p?.catch) p.catch(() => {});
    setPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p?.catch) p.catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    activeWordIdRef.current = null;
    activeSentIdRef.current = null;
    setPlaying(false);
    forceUpdate();
  }, []);

  const handleScrub = useCallback((e) => {
    const v = videoRef.current;
    if (!v || !duration) return;
    const rect  = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
  }, [duration]);

  const pct    = () => videoRef.current && duration ? (videoRef.current.currentTime / duration) * 100 : 0;
  const fmt    = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const curFmt = () => videoRef.current ? fmt(videoRef.current.currentTime) : "0:00";

  return (
    <div style={{ ...S.screen, paddingBottom: 40 }}>

      {/* HEADER */}
      <Header
        title="أحب ديني - المقطع 5"
        onBack={() => {
          cancelAnimationFrame(rafRef.current);
          if (videoRef.current) videoRef.current.pause();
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
          <span>☪️</span> أحب ديني
        </div>

        {/* VIDEO */}
        <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 28px rgba(13,45,107,0.22)", position: "relative", background: "#000" }}>
          {videoError ? (
            <div style={{ height: 200, background: "linear-gradient(135deg,#0D2D6B,#1a4a9e)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div style={{ fontSize: 48 }}>🎬</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>أَحُبُّ دِينِي — التَّعَاوُنُ</div>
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
                setPlaying(false);
                activeWordIdRef.current = null;
                activeSentIdRef.current = null;
                forceUpdate();
              }}
              onError={() => setVideoError(true)}
              playsInline
              muted={muted}
            />
          )}

          {/* Play overlay */}
          {!playing && !videoError && (
            <div onClick={togglePlay} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", background: "rgba(0,0,0,0.18)" }}>
              <div style={{ width: 58, height: 58, borderRadius: "50%", background: "rgba(0,168,150,0.92)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>▶</div>
            </div>
          )}

          {/* Live progress strip */}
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
          <button onClick={() => setMuted((m) => !m)} style={{ flex: 1, background: muted ? "#FCE4EC" : C.gray1, color: muted ? C.red : C.navy, border: "none", borderRadius: 10, padding: "10px 0", fontSize: 18, cursor: "pointer" }}>
            {muted ? "🔇" : "🔊"}
          </button>
        </div>

        {/* INTERACTIVE SENTENCES */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SENTENCES.map((sent) => (
            <InteractiveSentence
              key={sent.id}
              sent={sent}
              activeWordId={activeWordIdRef.current}
              activeSentId={activeSentIdRef.current}
              onSeek={onSeek}
            />
          ))}
        </div>

        {/* Quranic verse display card */}
        <div style={{ marginTop: 16, background: `linear-gradient(135deg,${C.navy},#1a4a9e)`, borderRadius: 16, padding: "18px 20px", textAlign: "center", boxShadow: "0 4px 20px rgba(13,45,107,0.3)" }}>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontFamily: "'Cairo','Segoe UI',sans-serif", marginBottom: 8 }}>قَالَ اللَّهُ تَعَالَى</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.white, fontFamily: "'Cairo','Segoe UI',sans-serif", lineHeight: 2.2, direction: "rtl" }}>
            ﴿وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى وَلَا تَعَاوَنُوا عَلَى الْإِثْمِ وَالْعُدْوَانِ﴾
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontFamily: "'Cairo','Segoe UI',sans-serif", marginTop: 8 }}>
            (سورة المائدة، الآية: 02)
          </div>
        </div>

      </div>
    </div>
  );
}
