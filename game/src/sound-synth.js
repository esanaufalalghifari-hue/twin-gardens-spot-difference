// Tiny WebAudio synth: every sound is generated, nothing is loaded.
// The context is created lazily on the first user gesture.

export class SoundSynth {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.context = new AudioCtor();
    }
    if (this.context && this.context.state === "suspended") {
      this.context.resume();
    }
    return this.context;
  }

  tone(freq, start, length, type = "sine", volume = 0.16) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = ctx.currentTime + start;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + length + 0.05);
  }

  findChime(streak) {
    const base = 523.25 * Math.pow(1.0595, Math.min(streak - 1, 7));
    this.tone(base, 0, 0.22, "sine", 0.18);
    this.tone(base * 1.25, 0.07, 0.24, "sine", 0.16);
    this.tone(base * 1.5, 0.14, 0.32, "triangle", 0.15);
  }

  wrongThud() {
    this.tone(140, 0, 0.18, "sine", 0.14);
    this.tone(98, 0.02, 0.22, "triangle", 0.1);
  }

  hintShimmer() {
    this.tone(1318.5, 0, 0.3, "sine", 0.08);
    this.tone(1760, 0.09, 0.34, "sine", 0.07);
    this.tone(2349.3, 0.18, 0.3, "sine", 0.05);
  }

  roundFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => this.tone(freq, i * 0.11, 0.4, "triangle", 0.16));
    this.tone(1318.5, 0.46, 0.55, "sine", 0.13);
  }

  campaignFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => this.tone(freq, i * 0.13, 0.45, "triangle", 0.15));
  }

  buttonClick() {
    this.tone(740, 0, 0.09, "triangle", 0.09);
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }
}
