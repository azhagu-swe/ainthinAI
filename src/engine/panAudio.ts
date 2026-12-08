import { SA_BASE_HZ, TOLKAPPIYAM_MATRIX } from '../data/tolkappiyamMatrix';
import type { ThinaiId } from '../data/types';

/**
 * Pure frequency helper verifying exact rational Just Intonation intervals
 * relative to Sa = C4 = 261.6 Hz.
 */
export function getJustIntonationFrequencies(thinai: ThinaiId): number[] {
  return TOLKAPPIYAM_MATRIX[thinai].pan.ratios.map(
    (r) => Math.round(SA_BASE_HZ * r * 10) / 10,
  );
}

/**
 * iOS-safe procedural Web Audio API Just-Intonation Yāḻ & Paṇ synthesizer.
 * - Muted by default (WCAG 1.4.2)
 * - Instantiates and resumes a single AudioContext strictly inside a user gesture
 * - Zero external .ogg / .mp3 dependencies (never fails decodeAudioData on iOS Safari)
 */
export class PanSoundscapeEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private droneOscGains: GainNode[] = [];
  private pluckTimer: number | null = null;
  private activeThinai: ThinaiId = 'kurinji';
  private playing = false;
  private volume = 0.28;
  private droneEnabled = true;
  private plucksEnabled = true;
  private noteStep = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.value = 0.24;
      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 540;
      this.droneGain.connect(droneFilter);
      droneFilter.connect(this.masterGain);
    }
    return this.ctx;
  }

  public async start(thinai: ThinaiId): Promise<boolean> {
    this.activeThinai = thinai;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    this.playing = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.volume, now, 0.35);

    this.rebuildDrone();
    this.schedulePlucks();
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.pluckTimer !== null) {
      window.clearInterval(this.pluckTimer);
      this.pluckTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
    }
    this.stopDroneOscs();
  }

  public setThinai(thinai: ThinaiId): void {
    if (this.activeThinai === thinai) return;
    this.activeThinai = thinai;
    this.noteStep = 0;
    if (this.playing) {
      this.rebuildDrone();
      this.schedulePlucks();
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(0.8, vol));
    if (this.ctx && this.masterGain && this.playing) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.12);
    }
  }

  public setLayers(droneEnabled: boolean, plucksEnabled: boolean): void {
    this.droneEnabled = droneEnabled;
    this.plucksEnabled = plucksEnabled;
    if (this.playing) {
      this.rebuildDrone();
      this.schedulePlucks();
    }
  }

  public pluckSwara(index: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const freqs = TOLKAPPIYAM_MATRIX[this.activeThinai].pan.frequenciesHz;
    const freq = freqs[index % freqs.length];
    this.triggerYalPluck(freq, 0.32);
  }

  /**
   * Fades the current drone voices out before stopping them so scale/layer
   * changes never produce an audible click. New voices crossfade in.
   */
  private stopDroneOscs(fade = false): void {
    const oscs = this.droneOscs;
    const gains = this.droneOscGains;
    this.droneOscs = [];
    this.droneOscGains = [];
    if (oscs.length === 0) return;

    if (fade && this.ctx) {
      const now = this.ctx.currentTime;
      for (const gain of gains) {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0.0001, now, 0.04);
      }
      window.setTimeout(() => {
        for (const osc of oscs) {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Ignore already stopped oscillators
          }
        }
        for (const gain of gains) gain.disconnect();
      }, 180);
      return;
    }

    for (const osc of oscs) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    }
    for (const gain of gains) gain.disconnect();
  }

  private rebuildDrone(): void {
    this.stopDroneOscs(true);
    if (!this.playing || !this.droneEnabled || !this.ctx || !this.droneGain) return;
    const ratios = TOLKAPPIYAM_MATRIX[this.activeThinai].pan.droneRatios;
    const now = this.ctx.currentTime;
    ratios.forEach((ratio, idx) => {
      if (!this.ctx || !this.droneGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(SA_BASE_HZ * ratio, now);
      gain.gain.value = idx === 0 ? 0.5 : 0.22;
      osc.connect(gain);
      gain.connect(this.droneGain);
      osc.start(now);
      this.droneOscs.push(osc);
      this.droneOscGains.push(gain);
    });
  }

  private schedulePlucks(): void {
    if (this.pluckTimer !== null) {
      window.clearInterval(this.pluckTimer);
      this.pluckTimer = null;
    }
    if (!this.playing || !this.plucksEnabled) return;
    const pan = TOLKAPPIYAM_MATRIX[this.activeThinai].pan;
    const pattern = [0, 2, 4, 3, 4, 1, 2, 0];
    this.triggerYalPluck(pan.frequenciesHz[0], 0.24);
    this.pluckTimer = window.setInterval(() => {
      if (!this.playing || !this.plucksEnabled) return;
      const idx = pattern[this.noteStep % pattern.length] % pan.frequenciesHz.length;
      const octaveMul = this.noteStep % 5 === 4 ? 2 : 1;
      this.triggerYalPluck(pan.frequenciesHz[idx] * octaveMul, 0.2);
      this.noteStep += 1;
    }, pan.tempoMs);
  }

  private triggerYalPluck(freqHz: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freqHz, now);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freqHz * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2600, freqHz * 4.5), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, freqHz * 1.2), now + 1.9);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.1);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.25;

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.2);
    overtone.stop(now + 2.2);
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
