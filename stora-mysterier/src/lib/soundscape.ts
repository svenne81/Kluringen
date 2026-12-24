export type SoundCueKind = "stage_unlock" | "clue_found" | "accusation" | "board_pin";

export interface AmbientConfig {
  enabled: boolean;
  volume: number;
  ducked: boolean;
}

type AudioContextCtor = typeof AudioContext;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

/**
 * Web Audio API-ljudmotor för TV-vyn (0 kr driftkostnad, inga tunga extra MP3-filer).
 * - Genererar en mjuk, lugn nordisk hamn-/utredningsatmosfär (lågpassfiltrerat vind-/vågbrus + varm klangbädd).
 * - Duckar automatiskt ner när vittnesmål, kapitel-intron eller upplösningsljud spelas.
 * - Spelar diskreta, syntetiserade ljudsignaler för händelser i utredningen.
 */
export class TvSoundscape {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private ambientStarted = false;
  private ambientNodes: AudioNode[] = [];
  private ambientSources: (AudioBufferSourceNode | OscillatorNode)[] = [];
  private config: AmbientConfig = { enabled: false, volume: 0.2, ducked: false };

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    try {
      this.ctx = new Ctor();
      return this.ctx;
    } catch {
      return null;
    }
  }

  async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      return ctx.state === "running";
    } catch {
      return false;
    }
  }

  private startAmbientGraph(ctx: AudioContext): void {
    if (this.ambientStarted) return;
    this.ambientStarted = true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.ambientGain = master;

    // 1. Mjukt brunt/rosa brus genom lågpassfilter (~240 Hz) med långsam LFO (vind & avlägsna vågor)
    const bufferSeconds = 4;
    const sampleCount = Math.floor(ctx.sampleRate * bufferSeconds);
    const noiseBuffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < sampleCount; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.setValueAtTime(240, ctx.currentTime);
    noiseFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.085, ctx.currentTime);
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(65, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(noiseFilter.frequency);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.32, ctx.currentTime);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);

    // 2. Ultralåg varm klangbädd (D2 + A2, mycket svag)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(210, ctx.currentTime);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.08, ctx.currentTime);
    padFilter.connect(padGain);
    padGain.connect(master);

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(73.42, ctx.currentTime); // D2
    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(110.0, ctx.currentTime); // A2
    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.45, ctx.currentTime);

    osc1.connect(padFilter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(padFilter);

    noise.start();
    lfo.start();
    osc1.start();
    osc2.start();

    this.ambientSources = [noise, lfo, osc1, osc2];
    this.ambientNodes = [master, noiseFilter, lfoGain, noiseGain, padFilter, padGain, osc2Gain];
  }

  configureAmbient(next: AmbientConfig): void {
    this.config = {
      enabled: Boolean(next.enabled),
      volume: clamp(next.volume, 0, 1),
      ducked: Boolean(next.ducked),
    };
    const ctx = this.ctx;
    if (!ctx) {
      if (!this.config.enabled) return;
      const created = this.ensureContext();
      if (!created) return;
      if (created.state === "running") {
        this.startAmbientGraph(created);
      }
      return;
    }
    if (this.config.enabled && !this.ambientStarted) {
      this.startAmbientGraph(ctx);
    }
    if (!this.ambientGain) return;

    const now = ctx.currentTime;
    // Skala ner max-gain så att 100% fortfarande är en behaglig vardagsrumsatmosfär
    const baseGain = this.config.enabled ? this.config.volume * 0.42 : 0;
    const targetGain = this.config.ducked ? baseGain * 0.22 : baseGain;
    const rampSeconds = this.config.ducked ? 0.35 : 0.75;

    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(Math.max(0.0001, this.ambientGain.gain.value), now);
    this.ambientGain.gain.linearRampToValueAtTime(Math.max(0.0001, targetGain), now + rampSeconds);
  }

  playCue(kind: SoundCueKind): void {
    const ctx = this.ctx ?? this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => undefined);
    }
    const now = ctx.currentTime + 0.01;

    if (kind === "stage_unlock") {
      // Varm, låg detektiv-klang: D3 -> A3 -> D4
      this.tone(ctx, 146.83, now, 0.9, 0.14, "triangle", 720);
      this.tone(ctx, 220.0, now + 0.14, 0.95, 0.11, "sine", 900);
      this.tone(ctx, 293.66, now + 0.28, 1.15, 0.09, "sine", 1100);
      return;
    }

    if (kind === "clue_found") {
      // Krispig, subtil noteringston: E5 -> B5
      this.tone(ctx, 659.25, now, 0.22, 0.09, "sine", 2600);
      this.tone(ctx, 987.77, now + 0.09, 0.38, 0.08, "sine", 3200);
      return;
    }

    if (kind === "accusation") {
      // Dramatisk låg moll-klang: D2 + A2 + F3
      this.tone(ctx, 73.42, now, 1.8, 0.18, "triangle", 380);
      this.tone(ctx, 110.0, now + 0.04, 1.7, 0.12, "sine", 480);
      this.tone(ctx, 174.61, now + 0.08, 1.6, 0.09, "sine", 620);
      return;
    }

    if (kind === "board_pin") {
      // Diskret kort nål-/korkklick (~45 ms)
      this.tone(ctx, 420, now, 0.045, 0.07, "triangle", 1100);
      this.tone(ctx, 190, now, 0.055, 0.06, "sine", 600);
    }
  }

  private tone(
    ctx: AudioContext,
    frequency: number,
    startTime: number,
    duration: number,
    peakGain: number,
    type: OscillatorType,
    cutoffHz: number,
  ): void {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoffHz, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  dispose(): void {
    for (const src of this.ambientSources) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
      try {
        src.disconnect();
      } catch {
        // ignore
      }
    }
    for (const node of this.ambientNodes) {
      try {
        node.disconnect();
      } catch {
        // ignore
      }
    }
    this.ambientSources = [];
    this.ambientNodes = [];
    this.ambientGain = null;
    this.ambientStarted = false;
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
  }
}
