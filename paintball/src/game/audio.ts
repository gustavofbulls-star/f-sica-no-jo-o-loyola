// Small synthesized sound kit (no downloads). Positional sounds use distance falloff + stereo pan.
export class Sfx {
  ctx: AudioContext | null = null;
  master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  volume = 0.8;
  listener = { x: 0, y: 0, z: 0, yaw: 0 };

  init() {
    if (this.ctx) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 0.6;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch { this.ctx = null; }
  }
  resume() { void this.ctx?.resume(); }
  setVolume(v: number) { this.volume = v; if (this.master) this.master.gain.value = v; }

  private out(x?: number, y?: number, z?: number, base = 1): AudioNode | null {
    const c = this.ctx; if (!c || !this.master) return null;
    const g = c.createGain();
    let vol = base, pan = 0;
    if (x !== undefined && z !== undefined) {
      const L = this.listener;
      const dx = x - L.x, dz = z - L.z, dy = (y ?? L.y) - L.y;
      const d = Math.hypot(dx, dy, dz);
      vol = base / (1 + d * d * 0.012);
      if (vol < 0.01) return null;
      const rx = Math.cos(L.yaw), rz = -Math.sin(L.yaw);
      pan = d > 0.5 ? Math.max(-1, Math.min(1, (dx * rx + dz * rz) / d)) * 0.85 : 0;
    }
    g.gain.value = vol;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(this.master); }
    else g.connect(this.master);
    return g;
  }

  private burst(dest: AudioNode, dur: number, freq: number, q: number, gain: number, type: BiquadFilterType = "bandpass", delay = 0) {
    const c = this.ctx!; const t = c.currentTime + delay;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t); s.stop(t + dur + 0.02);
  }
  private tone(dest: AudioNode, f0: number, f1: number, dur: number, gain: number, type: OscillatorType = "sine", delay = 0) {
    const c = this.ctx!; const t = c.currentTime + delay;
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
  }

  shot(weapon: string, x?: number, y?: number, z?: number) {
    const d = this.out(x, y, z, x === undefined ? 0.9 : 1.1); if (!d) return;
    if (weapon === "sniper") { this.burst(d, 0.22, 900, 0.8, 0.9); this.tone(d, 140, 50, 0.25, 0.6, "triangle"); this.burst(d, 0.08, 3500, 1.5, 0.4); }
    else if (weapon === "rifle") { this.burst(d, 0.09, 1300, 1.0, 0.7); this.tone(d, 190, 70, 0.1, 0.5, "triangle"); }
    else { this.burst(d, 0.08, 1700, 1.2, 0.6); this.tone(d, 230, 90, 0.08, 0.38, "triangle"); }
  }
  splat(x: number, y: number, z: number) { const d = this.out(x, y, z, 0.45); if (!d) return; this.burst(d, 0.07, 700 + Math.random() * 500, 0.9, 0.7, "lowpass"); }
  hitPlayer() { const d = this.out(undefined, undefined, undefined, 0.8); if (!d) return; this.burst(d, 0.12, 500, 0.7, 0.9, "lowpass"); this.tone(d, 300, 160, 0.12, 0.25, "square"); }
  hitMarker(head: boolean) { const d = this.out(undefined, undefined, undefined, 0.35); if (!d) return; this.tone(d, head ? 1900 : 1300, head ? 1700 : 1200, 0.06, 0.4, "square"); }
  kill(head: boolean) { const d = this.out(undefined, undefined, undefined, 0.45); if (!d) return; this.tone(d, 880, 880, 0.09, 0.4, "triangle"); this.tone(d, head ? 1760 : 1320, head ? 1760 : 1320, 0.16, 0.4, "triangle", 0.08); }
  step(x: number, y: number, z: number, loud = 1) { const d = this.out(x, y, z, 0.18 * loud); if (!d) return; this.burst(d, 0.05, 260 + Math.random() * 120, 0.8, 0.8, "lowpass"); }
  jump() { const d = this.out(undefined, undefined, undefined, 0.2); if (!d) return; this.burst(d, 0.06, 400, 0.7, 0.6, "lowpass"); }
  reload() { const d = this.out(undefined, undefined, undefined, 0.35); if (!d) return; this.burst(d, 0.04, 2500, 2, 0.6, "bandpass"); this.burst(d, 0.05, 1800, 2, 0.6, "bandpass", 0.35); this.tone(d, 600, 900, 0.05, 0.2, "square", 0.6); }
  empty() { const d = this.out(undefined, undefined, undefined, 0.35); if (!d) return; this.tone(d, 1200, 1100, 0.03, 0.3, "square"); }
  knife(x?: number, y?: number, z?: number) { const d = this.out(x, y, z, 0.5); if (!d) return; this.burst(d, 0.15, 3000, 0.6, 0.5, "highpass"); }
  ammo() { const d = this.out(undefined, undefined, undefined, 0.4); if (!d) return; this.tone(d, 500, 1000, 0.12, 0.3, "triangle"); this.tone(d, 1000, 1500, 0.12, 0.25, "triangle", 0.1); }
  respawn() { const d = this.out(undefined, undefined, undefined, 0.4); if (!d) return; this.tone(d, 200, 900, 0.5, 0.25, "sine"); this.burst(d, 0.5, 1200, 0.5, 0.2, "bandpass"); }
  portal() { const d = this.out(undefined, undefined, undefined, 0.5); if (!d) return; this.tone(d, 120, 600, 0.9, 0.3, "sine"); this.tone(d, 60, 300, 1.0, 0.2, "triangle"); }
  click() { const d = this.out(undefined, undefined, undefined, 0.3); if (!d) return; this.tone(d, 900, 700, 0.04, 0.25, "square"); }
  bad() { const d = this.out(undefined, undefined, undefined, 0.3); if (!d) return; this.tone(d, 220, 140, 0.18, 0.3, "square"); }
  good() { const d = this.out(undefined, undefined, undefined, 0.35); if (!d) return; this.tone(d, 660, 660, 0.08, 0.3, "triangle"); this.tone(d, 990, 990, 0.14, 0.3, "triangle", 0.08); }
  dispose() { void this.ctx?.close(); this.ctx = null; }
}
