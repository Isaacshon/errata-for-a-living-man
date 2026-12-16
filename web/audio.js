/* ==========================================================================
   Errata for a Living Man — Procedural Web Audio Foley & Footsteps (audio.js)
   100% synthesized in-browser; zero external audio files.
   Includes room-specific footsteps (oak / concrete / slate / linoleum).
   ========================================================================== */

window.ArchiveAudio = (function () {
  "use strict";

  let ctx = null;
  let enabled = false;
  let roomNodes = null;
  let noiseBuf = null;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    if (!noiseBuf && ctx) {
      const len = ctx.sampleRate * 2;
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.08) * 1.4;
      }
    }
    return ctx;
  }

  function startRoomTone() {
    const c = ensureContext();
    if (!c || roomNodes) return;
    const osc1 = c.createOscillator();
    const osc2 = c.createOscillator();
    const humFilter = c.createBiquadFilter();
    const humGain = c.createGain();
    osc1.type = "sine"; osc1.frequency.value = 58;
    osc2.type = "triangle"; osc2.frequency.value = 116;
    humFilter.type = "lowpass"; humFilter.frequency.value = 135;
    humGain.gain.setValueAtTime(0.0001, c.currentTime);
    humGain.gain.linearRampToValueAtTime(0.011, c.currentTime + 1.2);
    osc1.connect(humFilter); osc2.connect(humFilter);
    humFilter.connect(humGain); humGain.connect(c.destination);
    osc1.start(); osc2.start();

    const airSrc = c.createBufferSource();
    airSrc.buffer = noiseBuf; airSrc.loop = true;
    const airFilter = c.createBiquadFilter();
    airFilter.type = "bandpass"; airFilter.frequency.value = 480; airFilter.Q.value = 0.8;
    const airGain = c.createGain();
    airGain.gain.setValueAtTime(0.0001, c.currentTime);
    airGain.gain.linearRampToValueAtTime(0.007, c.currentTime + 1.4);
    airSrc.connect(airFilter); airFilter.connect(airGain); airGain.connect(c.destination);
    airSrc.start();
    roomNodes = { osc1, osc2, airSrc, humGain, airGain };
  }

  function stopRoomTone() {
    if (!roomNodes) return;
    try { roomNodes.osc1.stop(); roomNodes.osc2.stop(); roomNodes.airSrc.stop(); } catch (_) {}
    roomNodes = null;
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (enabled) startRoomTone();
    else stopRoomTone();
  }

  function playNoiseBurst({ freq = 1400, q = 1.2, duration = 0.12, volume = 0.045, type = "bandpass", sweepTo = null }) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c || !noiseBuf) return;
    const now = c.currentTime;
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const filter = c.createBiquadFilter();
    filter.type = type;
    filter.frequency.setValueAtTime(freq, now);
    if (sweepTo) filter.frequency.exponentialRampToValueAtTime(sweepTo, now + duration);
    filter.Q.value = q;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.014, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(filter); filter.connect(gain); gain.connect(c.destination);
    src.start(now, Math.random() * 1.1, duration + 0.02);
  }

  function playTone({ freq = 480, endFreq = null, duration = 0.05, volume = 0.024, wave = "sine" }) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain); gain.connect(c.destination);
    osc.start(now); osc.stop(now + duration + 0.01);
  }

  return {
    setEnabled,
    isEnabled() { return enabled; },
    stopAll: stopRoomTone,
    playFootstep(roomId) {
      if (roomId === "doc2") {
        // Salted winter snow & wet Montreal asphalt step
        playNoiseBurst({ freq: 2400, sweepTo: 1100, q: 0.9, duration: 0.068, volume: 0.032 });
        playTone({ freq: 115, endFreq: 62, duration: 0.045, volume: 0.015, wave: "triangle" });
      } else if (roomId === "doc3") {
        // Warm care-residence corridor tile step
        playNoiseBurst({ freq: 1850, sweepTo: 820, q: 1.8, duration: 0.042, volume: 0.022 });
      } else if (roomId === "doc4") {
        // Sunlit wood floor & snowy porch step
        playNoiseBurst({ freq: 1600, sweepTo: 720, q: 1.1, duration: 0.052, volume: 0.022 });
      } else {
        // Warm oak floorboard thud
        playTone({ freq: 120, endFreq: 58, duration: 0.06, volume: 0.022, wave: "triangle" });
        playNoiseBurst({ freq: 720, sweepTo: 280, q: 1.2, duration: 0.048, volume: 0.02 });
      }
    },
    playSealTear() {
      playNoiseBurst({ freq: 2400, sweepTo: 700, q: 1.4, duration: 0.28, volume: 0.08 });
      playTone({ freq: 180, endFreq: 75, duration: 0.12, volume: 0.035, wave: "triangle" });
    },
    playPaperTurn() {
      playNoiseBurst({ freq: 1900, sweepTo: 900, q: 1.1, duration: 0.12, volume: 0.04 });
    },
    playRelayTick() {
      playNoiseBurst({ freq: 3400, q: 3.0, duration: 0.028, volume: 0.035 });
      playTone({ freq: 620, endFreq: 420, duration: 0.035, volume: 0.016, wave: "sine" });
    },
    playStampThud() {
      playTone({ freq: 155, endFreq: 52, duration: 0.14, volume: 0.06, wave: "triangle" });
      playNoiseBurst({ freq: 1100, sweepTo: 400, q: 1.5, duration: 0.09, volume: 0.055 });
      setTimeout(() => playTone({ freq: 660, duration: 0.09, volume: 0.02 }), 55);
    },
    playBulkheadOpen() {
      playTone({ freq: 92, endFreq: 54, duration: 0.42, volume: 0.055, wave: "sawtooth" });
      playNoiseBurst({ freq: 640, sweepTo: 220, q: 1.6, duration: 0.38, volume: 0.05 });
    },
    playPencilScratch() {
      playNoiseBurst({ freq: 2900, sweepTo: 1850, q: 2.2, duration: 0.62, volume: 0.055 });
    },
    playErrorTap() {
      playTone({ freq: 210, endFreq: 130, duration: 0.08, volume: 0.03, wave: "sine" });
    },
  };
})();
