import { useCallback, useRef, useState, useEffect } from "react";

// Pre-load the Arabic voice list as early as possible.
// Chrome loads voices asynchronously; this primes the cache.
function loadVoices() {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    if (!synth) return resolve([]);
    const voices = synth.getVoices();
    if (voices.length) return resolve(voices);
    synth.addEventListener("voiceschanged", () => resolve(synth.getVoices()), { once: true });
  });
}

// Pick the best Arabic voice available on this device.
// Preference order: ar-SA > ar-EG > ar-* > any (fallback).
function pickArabicVoice(voices) {
  return (
    voices.find((v) => v.lang === "ar-SA") ||
    voices.find((v) => v.lang === "ar-EG") ||
    voices.find((v) => v.lang.startsWith("ar")) ||
    null
  );
}

export function useSpeak() {
  const voiceRef = useRef(null);          // cached Arabic voice
  const lastTextRef = useRef(null);       // debounce: skip if same text fires twice
  const [speakingText, setSpeakingText] = useState(null); // which text is currently spoken

  // Resolve voice once on mount
  useEffect(() => {
    loadVoices().then((voices) => {
      voiceRef.current = pickArabicVoice(voices);
    });
  }, []);

  const speak = useCallback((text) => {
    if (!text || !window.speechSynthesis) return;

    // Debounce: do not restart the same utterance on rapid hover re-triggers
    if (lastTextRef.current === text && window.speechSynthesis.speaking) return;
    lastTextRef.current = text;

    window.speechSynthesis.cancel();

    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "ar-SA";
    utt.rate = 0.82;      // slightly slower — clearer for children
    utt.pitch = 1.1;
    if (voiceRef.current) utt.voice = voiceRef.current;

    utt.onstart = () => setSpeakingText(text);
    utt.onend   = () => { setSpeakingText(null); lastTextRef.current = null; };
    utt.onerror = () => { setSpeakingText(null); lastTextRef.current = null; };

    window.speechSynthesis.speak(utt);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeakingText(null);
    lastTextRef.current = null;
  }, []);

  return { speak, stop, speakingText };
}
