/**
 * BusVideoBook.jsx — الحروف / حافلة / المقطع 5
 *
 * Interactive video for the word حافلة in the letters section (ح / ج).
 * Video: Videobus.mp4
 * Text : حافلة  (single vocabulary word)
 *
 * Same architecture as VideoBook.jsx:
 *  - RAF 60fps highlight loop
 *  - onSeek = direct DOM write, zero lag
 *  - Hover (desktop) / tap (mobile) → video seeks + plays
 *  - TTS fallback if video is silent (called only from user-gesture handlers)
 *
 * The word حافلة is highlighted from t=0 through the entire video.
 * Additional letter cards (حَ / حِ / حُ) each seek to t=0 and replay.
 */
import { useState, useEffect, useRef, useCallback, useReducer } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

// ─────────────────────────────────────────────────────────────────────────────
// DATA  — single word, entire video is its timestamp
// ─────────────────────────────────────────────────────────────────────────────
const VIDEO_SRC = "/Videobus.mp4";

const WORD = { id: "w1", sid: "s1", w: "حافلة", t: 0.0 };
const WORDS = [WORD];

const SENTENCES = [
  { id: "s1", t: 0.0, tts: "حافِلة" },
];

// Harakat variants for the writing exercise — each replays video from start
const HARAKAT = ["حَ", "حِ", "حُ"];

// ─────────────────────────────────────────────────────────────────────────────
// TTS helpers — only called from user-gesture handlers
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
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA"; u.rate = 0.82; u.pitch = 1.1; u.volume = 1.0;
  const v = getArVoice(); if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}
function ttsStop() { window.speechSynthesis?.cancel(); }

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

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveWord — same as VideoBook, single word variant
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
        padding: "8px 20px",
        borderRadius: 14,
        margin: "4px",
        fontFamily: "'Cairo','Segoe UI',sans-serif",
        fontSize: 32,
        fontWeight: isActive ? 900 : 700,
        lineHeight: 1.4,
        background: isActive ? C.navy   : "rgba(0,168,150,0.08)",
        color:      isActive ? C.white  : C.navy,
        transform:  isActive ? "scale(1.1)" : "scale(1)",
        boxShadow:  isActive
          ? "0 4px 18px rgba(13,45,107,0.45)"
          : "0 1px 6px rgba(0,168,150,0.15)",
        border: `2px solid ${isActive ? C.navy : C.teal}`,
        userSelect: "none",
        WebkitTouchCallout: "none",
      }}
    >
      {word.w}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export function BusVideoBook({ onBack }) {
  const videoRef        = useRef(null);
  const rafRef          = useRef(null);
  const silentRef       = useRef(false);
  const activeWordIdRef = useRef(null);
  const activeSentIdRef = useRef(null);

  const [playing,    setPlaying]    = useState(false);
  const [muted,      setMuted]      = useState(false);
  const [duration,   setDuration]   = useState(5);
  const [videoError, setVideoError] = useState(false);
  const [, forceUpdate]             = useReducer(n => n + 1, 0);

  // ── RAF 60fps highlight ──────────────────────────────────────────────────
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
    const v = videoRef.current; if (!v) return;
    setDuration(v.duration);
    if (v.audioTracks && v.audioTracks.length === 0) silentRef.current = true;
  }, []);

  // ── onSeek — direct DOM write, zero lag ──────────────────────────────────
  const onSeek = useCallback((t) => {
    const v = videoRef.current; if (!v) return;
    v.currentTime = Math.max(0, Math.min(t, v.duration || duration));
    const p = v.play(); if (p?.catch) p.catch(() => {});
    setPlaying(true);
    if (silentRef.current) ttsSpeak("حافِلة");
  }, [duration]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current; if (!v) return;
    if (v.paused) {
      const p = v.play(); if (p?.catch) p.catch(() => {});
      setPlaying(true);
      if (silentRef.current) ttsSpeak("حافِلة");
    } else {
      v.pause(); ttsStop(); setPlaying(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    const v = videoRef.current; if (!v) return;
    v.pause(); v.currentTime = 0; ttsStop();
    activeWordIdRef.current = null; activeSentIdRef.current = null;
    setPlaying(false); forceUpdate();
  }, []);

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
        title="الحروف - حافلة"
        onBack={() => {
          cancelAnimationFrame(rafRef.current);
          if (videoRef.current) videoRef.current.pause();
          ttsStop(); onBack();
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
          <span>🔤</span> الحروف — ح
        </div>

        {/* VIDEO */}
        <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 28px rgba(13,45,107,0.22)", position: "relative", background: "#000" }}>
          {videoError ? (
            <div style={{ height: 200, background: `linear-gradient(135deg,${C.navy},#1a4a9e)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div style={{ fontSize: 64 }}>🚌</div>
              <div style={{ color: "#fff", fontSize: 20, fontWeight: 900, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>حافلة</div>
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
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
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

        {/* INTERACTIVE WORD — click/hover/tap to play video + hear the word */}
        <div style={{ background: C.white, borderRadius: 16, padding: "20px 16px", boxShadow: "0 4px 16px rgba(13,45,107,0.09)", marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: C.gray3, fontFamily: "'Cairo','Segoe UI',sans-serif", marginBottom: 12, textAlign: "center" }}>
            {isTouch() ? "اضغط على الكلمة لتشغيل الفيديو" : "مرّر على الكلمة لتشغيل الفيديو"}
          </div>

          {/* The single interactive word — big, centred */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 52, lineHeight: 1 }}>🚌</span>
            <InteractiveWord
              word={WORD}
              isActive={activeWordIdRef.current === WORD.id}
              onSeek={onSeek}
            />
          </div>

          {/* Harakat variants — each tap replays from start + speaks */}
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 16 }}>
            {HARAKAT.map(h => (
              <div
                key={h}
                onClick={() => { onSeek(0); ttsSpeak(h); }}
                style={{
                  width: 52, height: 52, borderRadius: 12,
                  border: `2px dashed ${C.teal}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 22, fontWeight: 700, color: C.navy,
                  fontFamily: "'Cairo','Segoe UI',sans-serif",
                  cursor: "pointer", background: C.tealLt,
                  userSelect: "none",
                }}
              >
                {h}
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 8, fontSize: 11, color: C.gray3, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
            اضغط على الحركات للاستماع
          </div>
        </div>

        {/* Letter showcase */}
        <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
          {[["ح", "حاء", C.navy], ["ج", "جيم", C.teal]].map(([letter, name, bg]) => (
            <div
              key={letter}
              onClick={() => ttsSpeak(name)}
              style={{
                width: 80, height: 80, borderRadius: 18,
                background: bg,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: 4, cursor: "pointer",
                boxShadow: "0 4px 14px rgba(0,0,0,0.18)",
                userSelect: "none",
              }}
            >
              <span style={{ fontSize: 38, fontWeight: 900, color: C.white, fontFamily: "'Cairo','Segoe UI',sans-serif" }}>{letter}</span>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.75)", fontFamily: "'Cairo','Segoe UI',sans-serif" }}>{name}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
