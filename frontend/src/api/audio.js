// Web Audio API Synthesizer for high-fidelity sensory feedback
// Operates on the fly without loading heavy external asset audio files.

let audioCtx = null;
let isMuted = true; // Default muted for academic/demo convenience

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export const audioSynth = {
  toggleMute: () => {
    isMuted = !isMuted;
    // Wake up context if unmuting
    if (!isMuted) {
      getAudioContext();
    }
    return isMuted;
  },

  getMuteState: () => isMuted,

  // A crisp mechanical ping when a node is extracted/visited
  playNodeTick: (frequency = 650) => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(frequency * 1.5, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch (err) {
      console.warn('Audio synth tick failed:', err.message);
    }
  },

  // A subtle low-frequency click when a road relaxes
  playRelaxClick: () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, ctx.currentTime);

      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (err) {
      // Ignored
    }
  },

  // A gorgeous, sweeping major chord chime when destination is successfully reached
  playSuccessChime: () => {
    if (isMuted) return;
    try {
      const ctx = getAudioContext();
      // Notes of C major chord: C5 (523Hz), E5 (659Hz), G5 (784Hz), C6 (1046Hz) arpeggio
      const notes = [523.25, 659.25, 783.99, 1046.50];
      const now = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const timeOffset = idx * 0.06;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + timeOffset);

        gain.gain.setValueAtTime(0.0, now + timeOffset);
        gain.gain.linearRampToValueAtTime(0.08, now + timeOffset + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + timeOffset + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + timeOffset);
        osc.stop(now + timeOffset + 0.4);
      });
    } catch (err) {
      console.warn('Audio success chime failed:', err.message);
    }
  }
};
