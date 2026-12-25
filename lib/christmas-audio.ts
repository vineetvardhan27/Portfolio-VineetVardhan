/**
 * Web Audio API Holiday Chime & Sleigh-Bell Synthesizer
 *
 * - Zero external MP3/audio asset dependencies (works fully offline).
 * - Synthesizes a gentle celesta / music-box "Jingle Bells" chorus with warm
 *   harmonic accompaniment and subtle filtered sleigh-bell rhythm.
 * - Strictly starts only when invoked inside a user gesture handler.
 * - Tracks every scheduled node and timer for click-free fade-out & full cleanup.
 */

interface NoteEvent {
  /** Semitone/note name (e.g. "E5") or null for rest */
  note: string | null;
  /** Duration in beats */
  beats: number;
  /** Optional chord root + fifth bass accompaniment */
  bass?: [string, string];
  /** Trigger sleigh bell shimmer on this beat */
  bell?: "strong" | "soft";
}

const NOTE_FREQS: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

// Gentle "Jingle Bells" chorus arrangement in C major
const JINGLE_BELLS_SEQUENCE: NoteEvent[] = [
  // Measure 1: Jin-gle bells
  { note: "E5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  // Measure 2: jin-gle bells
  { note: "E5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  // Measure 3: jin-gle all the way
  { note: "E5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "G5", beats: 1, bell: "soft" },
  { note: "C5", beats: 1.5, bell: "strong" },
  { note: "D5", beats: 0.5 },

  // Measure 4: way
  { note: "E5", beats: 3, bass: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 1, bell: "soft" },

  // Measure 5: Oh what fun it
  { note: "F5", beats: 1, bass: ["F3", "C4"], bell: "strong" },
  { note: "F5", beats: 1, bell: "soft" },
  { note: "F5", beats: 1.5, bell: "strong" },
  { note: "F5", beats: 0.5 },

  // Measure 6: is to ride in
  { note: "F5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 1, bell: "strong" },
  { note: "E5", beats: 0.5 },
  { note: "E5", beats: 0.5 },

  // Measure 7: a one-horse o-pen
  { note: "E5", beats: 1, bass: ["D3", "A3"], bell: "strong" },
  { note: "D5", beats: 1, bell: "soft" },
  { note: "D5", beats: 1, bell: "strong" },
  { note: "E5", beats: 1 },

  // Measure 8: sleigh!
  { note: "D5", beats: 2, bass: ["G3", "D4"], bell: "strong" },
  { note: "G5", beats: 2, bell: "soft" },

  // Measure 9: Jin-gle bells
  { note: "E5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  // Measure 10: jin-gle bells
  { note: "E5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  // Measure 11: jin-gle all the way
  { note: "E5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "G5", beats: 1, bell: "soft" },
  { note: "C5", beats: 1.5, bell: "strong" },
  { note: "D5", beats: 0.5 },

  // Measure 12: way
  { note: "E5", beats: 3, bass: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 1, bell: "soft" },

  // Measure 13: Oh what fun it
  { note: "F5", beats: 1, bass: ["F3", "C4"], bell: "strong" },
  { note: "F5", beats: 1, bell: "soft" },
  { note: "F5", beats: 1.5, bell: "strong" },
  { note: "F5", beats: 0.5 },

  // Measure 14: is to ride in
  { note: "F5", beats: 1, bass: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 1, bell: "strong" },
  { note: "E5", beats: 0.5 },
  { note: "E5", beats: 0.5 },

  // Measure 15: a one-horse o-pen
  { note: "G5", beats: 1, bass: ["G3", "D4"], bell: "strong" },
  { note: "G5", beats: 1, bell: "soft" },
  { note: "F5", beats: 1, bell: "strong" },
  { note: "D5", beats: 1 },

  // Measure 16: sleigh! + gentle breathing rest before loop
  { note: "C5", beats: 3.5, bass: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 2.5 },
];

const BPM = 132;
const BEAT_DURATION = 60 / BPM;
const LOOKAHEAD_SECONDS = 0.25;
const SCHEDULER_INTERVAL_MS = 80;

export class ChristmasAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lowpassFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private delayWet: GainNode | null = null;
  private bellNoiseBuffer: AudioBuffer | null = null;
  private activeNodes = new Set<AudioScheduledSourceNode>();
  private schedulerTimer: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private running = false;
  private volume = 0.2;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx || this.ctx.state === "closed") {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const delay = ctx.createDelay(0.6);
      const feedback = ctx.createGain();
      const wet = ctx.createGain();

      // Warm celesta shaping
      filter.type = "lowpass";
      filter.frequency.value = 3400;
      filter.Q.value = 0.7;

      // Subtle music-box room shimmer
      delay.delayTime.value = 0.26;
      feedback.gain.value = 0.22;
      wet.gain.value = 0.16;

      master.gain.value = 0;

      // Dry path
      filter.connect(master);
      // Wet echo path
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wet);
      wet.connect(master);

      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.lowpassFilter = filter;
      this.delayNode = delay;
      this.delayFeedback = feedback;
      this.delayWet = wet;
      this.bellNoiseBuffer = this.createNoiseBuffer(ctx);
    }

    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const sampleCount = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.032));
    }
    return buffer;
  }

  private trackNode(node: AudioScheduledSourceNode) {
    this.activeNodes.add(node);
    node.onended = () => {
      this.activeNodes.delete(node);
      try {
        node.disconnect();
      } catch {
        // Already disconnected
      }
    };
  }

  private scheduleCelestaNote(freq: number, startTime: number, duration: number) {
    const ctx = this.ctx;
    const dest = this.lowpassFilter;
    if (!ctx || !dest) return;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(0.28, startTime + 0.012);
    noteGain.gain.exponentialRampToValueAtTime(0.06, startTime + Math.min(0.45, duration * 0.75));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.25);
    noteGain.connect(dest);

    // Pure fundamental sine
    const oscMain = ctx.createOscillator();
    oscMain.type = "sine";
    oscMain.frequency.setValueAtTime(freq, startTime);
    oscMain.connect(noteGain);

    // Gentle music-box 2nd harmonic (triangle)
    const oscHarm = ctx.createOscillator();
    const harmGain = ctx.createGain();
    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);
    harmGain.gain.value = 0.14;
    oscHarm.connect(harmGain);
    harmGain.connect(noteGain);

    // Delicate glockenspiel shimmer partial (3rd harmonic)
    const oscSpark = ctx.createOscillator();
    const sparkGain = ctx.createGain();
    oscSpark.type = "sine";
    oscSpark.frequency.setValueAtTime(freq * 3, startTime);
    sparkGain.gain.value = 0.045;
    oscSpark.connect(sparkGain);
    sparkGain.connect(noteGain);

    this.trackNode(oscMain);
    this.trackNode(oscHarm);
    this.trackNode(oscSpark);

    const stopAt = startTime + duration + 0.28;
    oscMain.start(startTime);
    oscHarm.start(startTime);
    oscSpark.start(startTime);
    oscMain.stop(stopAt);
    oscHarm.stop(stopAt);
    oscSpark.stop(stopAt);
  }

  private scheduleBassHarmony(notes: [string, string], startTime: number, duration: number) {
    const ctx = this.ctx;
    const dest = this.lowpassFilter;
    if (!ctx || !dest) return;

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(0.11, startTime + 0.04);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 2.2);
    chordGain.connect(dest);

    notes.forEach((n) => {
      const freq = NOTE_FREQS[n];
      if (!freq) return;
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.connect(chordGain);
      this.trackNode(osc);
      osc.start(startTime);
      osc.stop(startTime + duration * 2.25);
    });
  }

  private scheduleSleighBell(startTime: number, strength: "strong" | "soft") {
    const ctx = this.ctx;
    const dest = this.masterGain;
    const buffer = this.bellNoiseBuffer;
    if (!ctx || !dest || !buffer) return;

    const level = strength === "strong" ? 0.14 : 0.075;

    // Crisp filtered noise shaker
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(6200, startTime);
    bp.Q.setValueAtTime(2.6, startTime);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, startTime);
    nGain.gain.linearRampToValueAtTime(level, startTime + 0.006);
    nGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.1);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(dest);

    this.trackNode(noise);
    noise.start(startTime);
    noise.stop(startTime + 0.11);

    // Subtle metallic jingle chime partial
    const chime = ctx.createOscillator();
    const cGain = ctx.createGain();
    chime.type = "sine";
    chime.frequency.setValueAtTime(strength === "strong" ? 5480 : 6140, startTime);
    cGain.gain.setValueAtTime(0.0001, startTime);
    cGain.gain.linearRampToValueAtTime(level * 0.18, startTime + 0.004);
    cGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.08);
    chime.connect(cGain);
    cGain.connect(dest);
    this.trackNode(chime);
    chime.start(startTime);
    chime.stop(startTime + 0.085);
  }

  private runScheduler = () => {
    if (!this.running || !this.ctx || this.ctx.state !== "running") return;

    while (this.nextNoteTime < this.ctx.currentTime + LOOKAHEAD_SECONDS) {
      const event = JINGLE_BELLS_SEQUENCE[this.stepIndex];
      const dur = event.beats * BEAT_DURATION;

      if (event.note && NOTE_FREQS[event.note]) {
        this.scheduleCelestaNote(NOTE_FREQS[event.note], this.nextNoteTime, dur);
      }
      if (event.bass) {
        this.scheduleBassHarmony(event.bass, this.nextNoteTime, dur);
      }
      if (event.bell) {
        this.scheduleSleighBell(this.nextNoteTime, event.bell);
      }

      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % JINGLE_BELLS_SEQUENCE.length;
    }

    this.schedulerTimer = window.setTimeout(this.runScheduler, SCHEDULER_INTERVAL_MS);
  };

  /**
   * Must be called directly inside a user gesture handler (click/tap).
   */
  public async start(initialVolume?: number): Promise<boolean> {
    if (typeof initialVolume === "number") {
      this.volume = Math.max(0, Math.min(1, initialVolume));
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    if (this.running) {
      this.setVolume(this.volume);
      return true;
    }

    this.running = true;
    this.stepIndex = 0;
    this.nextNoteTime = ctx.currentTime + 0.06;

    // Gentle fade-in (no clicks/pops)
    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.65, ctx.currentTime + 0.25);

    this.runScheduler();
    return true;
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (!this.ctx || !this.masterGain || !this.running) return;
    try {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.65, this.ctx.currentTime, 0.03);
    } catch {
      // Ignore audio param timing errors during teardown
    }
  }

  public isRunning(): boolean {
    return this.running;
  }

  public stop() {
    this.running = false;

    if (this.schedulerTimer !== null) {
      window.clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    const ctx = this.ctx;
    const master = this.masterGain;

    if (ctx && master && ctx.state !== "closed") {
      try {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.015);
      } catch {
        // Ignore teardown race
      }
    }

    // Stop all scheduled oscillators & noise buffers immediately
    this.activeNodes.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Node may have already ended
      }
    });
    this.activeNodes.clear();

    // Suspend/close cleanly to free OS audio threads
    if (ctx && ctx.state !== "closed") {
      ctx.suspend().catch(() => {});
    }
  }

  public dispose() {
    this.stop();

    const ctx = this.ctx;
    this.ctx = null;
    this.masterGain = null;
    this.lowpassFilter = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.delayWet = null;
    this.bellNoiseBuffer = null;

    if (ctx && ctx.state !== "closed") {
      ctx.close().catch(() => {});
    }
  }
}
