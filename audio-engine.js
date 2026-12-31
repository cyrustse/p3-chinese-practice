// Web Audio 互動音效引擎 + 廣東話語音朗讀（小三中文樂園）

let audioCtx = null;
let sfxEnabled = true;

const TONES = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  C5: 523.25,
  E5: 659.25,
  G5: 783.99
};

function getCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.2, type = 'triangle', volume = 0.22, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.03);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (type === 'correct') {
    playTone(TONES.C5, 0.14, 'triangle', 0.24, 0);
    playTone(TONES.E5, 0.14, 'triangle', 0.24, 0.07);
    playTone(TONES.G5, 0.24, 'triangle', 0.26, 0.14);
  } else if (type === 'wrong') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(145, now + 0.22);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'win') {
    [TONES.C4, TONES.E4, TONES.G4, TONES.C5, TONES.E5].forEach((freq, i) => {
      playTone(freq, 0.28, 'triangle', 0.25, i * 0.1);
    });
  } else if (type === 'pop') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } else if (type === 'splash') {
    playTone(TONES.G4, 0.11, 'sine', 0.2, 0);
    playTone(TONES.C5, 0.18, 'sine', 0.22, 0.07);
  } else if (type === 'click') {
    playTone(540, 0.055, 'sine', 0.14, 0);
  }
}

export function speakCantonese(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  window.speechSynthesis.cancel();
  const clean = String(text)
    .replace(/＿＿＿/g, ' 什麼 ')
    .replace(/□/g, ' 什麼 ')
    .replace(/[🔍🏮✍️🧩📖⭐🔥🏅🎉💡✅❌📝✏️📕🗺️🔊]/g, '');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}
