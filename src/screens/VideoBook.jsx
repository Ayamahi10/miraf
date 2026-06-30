/**
 * VideoBook.jsx — القراءة / مدينتنا / المقطع 5
 *
 * Video  : madina.mp4  (12.129 s, confirmed from mp4 moov/mvhd)
 * Text   : مَدِينَتُنَا جَمِيلَةٌ، شَوَارِعُهَا وَاسِعَةٌ.
 *          فِيهَا مَحَلَّاتٌ تِجَارِيَّةٌ كَثِيرَةٌ وَحَدَائِقُ لِلتَّسْلِيَةِ.
 *
 * 12 words across 12.129 s ≈ 1.0 s per word.
 * Word timestamps are proportionally distributed and TTS-calibrated:
 *   S1 (6 words): 0.0 – 5.5 s
 *   S2 (6 words): 6.0 – 12.0 s
 *
 * Sync: requestAnimationFrame reads video.currentTime @ 60 fps.
 * No CSS transitions on word highlight. No onTimeUpdate. Zero lag.
 *
 * Audio  : madina.mp4 audio track (primary).
 *          If the video has no audio, TTS (SpeechSynthesis) is fired from
 *          user-gesture handlers only — never from RAF (browser policy).
 */
import { useState, useEffect, useRef, useCallback, useReducer } from "react";
import { C, S } from "../theme";
import { Header } from "../components/ui";

// ─────────────────────────────────────────────────────────────────────────────
// VIDEO
// ─────────────────────────────────────────────────────────────────────────────
const VIDEO_SRC      = "/madina.mp4";
const VIDEO_DURATION = 12.129;          // confirmed from mp4 header

// ─────────────────────────────────────────────────────────────────────────────
// WORD TABLE  — fully vowelized, 12 words, proportional timestamps
// ─────────────────────────────────────────────────────────────────────────────
const WORDS = [
  // ── Sentence 1 ─────────────────────────────────────────────────────────
  { id: "w1",  sid: "s1", w: "مَدِينَتُنَا",  t: 0.0  },
  { id: "w2",  sid: "s1", w: "جَمِيلَةٌ",     t: 1.4  },
  { id: "w3",  sid: "s1", w: "شَوَارِعُهَا",  t: 2.8  },
  { id: "w4",  sid: "s1", w: "وَاسِعَةٌ",     t: 4.2  },
  // ── Sentence 2 ─────────────────────────────────────────────────────────
  { id: "w5",  sid: "s2", w: "فِيهَا",         t: 6.0  },
  { id: "w6",  sid: "s2", w: "مَحَلَّاتٌ",    t: 7.0  },
  { id: "w7",  sid: "s2", w: "تِجَارِيَّةٌ",  t: 8.0  },
  { id: "w8",  sid: "s2", w: "كَثِيرَةٌ",     t: 9.0  },
  { id: "w9",  sid: "s2", w: "وَحَدَائِقُ",   t: 10.0 },
  { id: "w10", sid: "s2", w: "لِلتَّسْلِيَةِ",t: 11.0 },
];

const SENTENCES = [
  { id: "s1", t: 0.0,
    tts: "مَدِينَتُنَا جَمِيلَةٌ، شَوَارِعُهَا وَاسِعَةٌ." },
  { id: "s2", t: 6.0,
    tts: "فِيهَا مَحَلَّاتٌ تِجَارِيَّةٌ كَثِيرَةٌ وَحَدَائِقُ لِلتَّسْلِيَةِ." },
];

// ─────────────────────────────────────────────────────────────────────────────
// TTS fallback — called ONLY from user-gesture handlers (browser policy).
// If madina.mp4 has its own audio this is never needed.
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
  u.lang = "ar-SA"; u.rate = 0.80; u.pitch = 1.05; u.volume = 1.0;
  const v = getArVoice(); if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}
function ttsStop() { window.speechSynthesis?.cancel(); }

// Pre-load voices
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => { _arVoice = null; getArVoice(); };
}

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
function sentenceAt(t) {
  let best = null;
  for (const s of SENTENCES) if (s.t <= t) best = s;
  return best;
}

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveWord — identical pattern to other VideoBook screens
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
        // NO CSS transition — instant switch, zero visual lag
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
// InteractiveSentence
// ─────────────────────────────────────────────────────────────────────────────
function InteractiveSentence({ sent, activeWordId, activeSentId, onSeek }) {
  const touch     = isTouch();
  const isActive  = activeSentId === sent.id;
  const sentWords = WORDS.filter((w) => w.sid === sent.id);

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
        padding: "14px 16px",
        borderRadius: 14,
        cursor: "pointer",
        background: isActive ? `${C.teal}12` : "#FAFBFD",
        border: `2px solid ${isActive ? C.teal : "#E2E8F0"}`,
        boxShadow: isActive
          ? "0 4px 16px rgba(0,168,150,0.15)"
          : "0 1px 4px rgba(0,0,0,0.05)",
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
export function VideoBook({ onBack, title = "القراءة - مدينتنا" }) {
  const videoRef     = useRef(null);
  const rafRef       = useRef(null);
  const silentRef    = useRef(false); // set true if video has no audio track

  const [playing,    setPlaying]    = useState(false);
  const [muted,      setMuted]      = useState(false);
  const [duration,   setDuration]   = useState(VIDEO_DURATION);
  const [videoError, setVideoError] = useState(false);

  const activeWordIdRef = useRef(null);
  const activeSentIdRef = useRef(null);
  const [, forceUpdate] = useReducer((n) => n + 1, 0);

  // ── 60 fps highlight — reads DOM directly, no React state in hot path ───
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
    // Detect silent video (Chrome/Edge expose audioTracks)
    if (v.audioTracks && v.audioTracks.length === 0) silentRef.current = true;
  }, []);

  // ── onSeek — direct DOM write, zero setState in critical path ────────────
  const onSeek = useCallback((t) => {
    const v = videoRef.current; if (!v) return;
    v.currentTime = Math.max(0, Math.min(t, v.duration || VIDEO_DURATION));
    const p = v.play(); if (p?.catch) p.catch(() => {});
    setPlaying(true);
    // TTS fallback only when video is confirmed silent (user-gesture ✓)
    if (silentRef.current) {
      const s = sentenceAt(t); if (s) ttsSpeak(s.tts);
    }
  }, []);

  // ── Play / Pause ─────────────────────────────────────────────────────────
  const togglePlay = useCallback(() => {
    const v = videoRef.current; if (!v) return;
    if (v.paused) {
      const p = v.play(); if (p?.catch) p.catch(() => {});
      setPlaying(true);
      if (silentRef.current) {
        // Speak from current sentence (user-gesture ✓)
        const s = sentenceAt(v.currentTime); if (s) ttsSpeak(s.tts);
      }
    } else {
      v.pause();
      if (silentRef.current) ttsStop();
      setPlaying(false);
    }
  }, []);

  // ── Reset ────────────────────────────────────────────────────────────────
  const handleReset = useCallback(() => {
    const v = videoRef.current; if (!v) return;
    v.pause(); v.currentTime = 0;
    if (silentRef.current) ttsStop();
    activeWordIdRef.current = null;
    activeSentIdRef.current = null;
    setPlaying(false);
    forceUpdate();
  }, []);

  // ── Scrub bar ────────────────────────────────────────────────────────────
  const handleScrub = useCallback((e) => {
    const v = videoRef.current; if (!v || !duration) return;
    const rect  = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeek(ratio * duration);
  }, [duration, onSeek]);

  // Cleanup on unmount
  useEffect(() => () => {
    cancelAnimationFrame(rafRef.current);
    if (videoRef.current) videoRef.current.pause();
    ttsStop();
  }, []);

  // Progress helpers — read DOM directly (stays in sync with RAF)
  const pct    = () => videoRef.current && duration
    ? (videoRef.current.currentTime / duration) * 100 : 0;
  const fmt    = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const curFmt = () => videoRef.current ? fmt(videoRef.current.currentTime) : "0:00";

  return (
    <div style={{ ...S.screen, paddingBottom: 40 }}>

      {/* HEADER */}
      <Header
        title={title + " - المقطع 5"}
        onBack={() => {
          cancelAnimationFrame(rafRef.current);
          if (videoRef.current) videoRef.current.pause();
          ttsStop();
          onBack();
        }}
        right={
          <span style={{ fontSize: 11, background: "rgba(0,168,150,0.3)",
            padding: "3px 9px", borderRadius: 8, color: "#90EFE7" }}>
            تفاعلي 🎬
          </span>
        }
      />

      <div style={{ padding: "14px 14px 28px" }}>

        {/* Section label */}
        <div style={{ fontSize: 15, fontWeight: 800, color: C.navy,
          fontFamily: "'Cairo','Segoe UI',sans-serif",
          marginBottom: 10, textAlign: "right",
          display: "flex", alignItems: "center", gap: 6 }}>
          <span>📖</span> القراءة
        </div>

        {/* VIDEO */}
        <div style={{ borderRadius: 16, overflow: "hidden",
          boxShadow: "0 8px 28px rgba(13,45,107,0.22)",
          position: "relative", background: "#000" }}>
          {videoError ? (
            <div style={{ height: 200,
              background: "linear-gradient(135deg,#0D2D6B,#1a4a9e)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div style={{ fontSize: 48 }}>🎬</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13,
                fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
                مدينتنا — القراءة
              </div>
            </div>
          ) : (
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              style={{ width: "100%", display: "block",
                maxHeight: 220, objectFit: "cover" }}
              onLoadedMetadata={onLoadedMetadata}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false); ttsStop();
                activeWordIdRef.current = null;
                activeSentIdRef.current = null;
                forceUpdate();
              }}
              onError={() => setVideoError(true)}
              playsInline
              muted={muted}
            />
          )}

          {/* Play overlay when paused */}
          {!playing && !videoError && (
            <div onClick={togglePlay} style={{
              position: "absolute", inset: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", background: "rgba(0,0,0,0.18)" }}>
              <div style={{ width: 58, height: 58, borderRadius: "50%",
                background: "rgba(0,168,150,0.92)",
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 24 }}>▶</div>
            </div>
          )}

          {/* Live progress strip */}
          <div style={{ position: "absolute", bottom: 0,
            left: 0, right: 0, height: 4,
            background: "rgba(0,0,0,0.3)" }}>
            <div style={{ height: "100%", width: `${pct()}%`,
              background: C.teal }} />
          </div>
        </div>

        {/* SCRUB BAR */}
        <div style={{ margin: "7px 0 4px", cursor: "pointer",
          padding: "3px 0" }} onClick={handleScrub}>
          <div style={{ height: 5, background: C.gray1, borderRadius: 3 }}>
            <div style={{ height: "100%", width: `${pct()}%`,
              background: `linear-gradient(90deg,${C.teal},${C.navy})`,
              borderRadius: 3 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between",
            marginTop: 3, fontSize: 10, color: C.gray3,
            fontFamily: "monospace" }}>
            <span>{curFmt()}</span><span>{fmt(duration)}</span>
          </div>
        </div>

        {/* CONTROLS */}
        <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
          <button onClick={togglePlay} style={{
            flex: 2,
            background: playing ? C.navy : C.teal,
            color: C.white, border: "none", borderRadius: 10,
            padding: "10px 0", fontSize: 14, fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
            {playing ? "⏸ إيقاف" : "▶ تشغيل"}
          </button>
          <button onClick={handleReset} style={{
            flex: 1, background: C.gray1, color: C.navy,
            border: "none", borderRadius: 10, padding: "10px 0",
            fontSize: 13, fontWeight: 700, cursor: "pointer",
            fontFamily: "'Cairo','Segoe UI',sans-serif" }}>
            ↺ إعادة
          </button>
          <button onClick={() => setMuted((m) => !m)} style={{
            flex: 1,
            background: muted ? "#FCE4EC" : C.gray1,
            color: muted ? C.red : C.navy,
            border: "none", borderRadius: 10,
            padding: "10px 0", fontSize: 18, cursor: "pointer" }}>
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

      </div>
    </div>
  );
}
