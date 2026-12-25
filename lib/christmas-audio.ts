/**
 * Web Audio API Copyright-Free Holiday Music Synthesizer
 *
 * - Zero external MP3/audio asset dependencies (works fully offline).
 * - Includes 4 copyright-free / public-domain tracks:
 *   1. "jingle-bells"  — Jingle Bells (Public Domain, 1857)
 *   2. "winter-synth"  — Original 80s-inspired retro synth-pop holiday loop
 *   3. "we-wish-you"   — We Wish You a Merry Christmas (Public Domain, traditional)
 *   4. "silent-night"  — Silent Night (Public Domain, 1818)
 * - Strictly starts only when invoked inside a user gesture handler.
 * - Tracks every scheduled node and timer for click-free fade-out & full cleanup.
 */

export type HolidayTrackId =
  | "jingle-bells"
  | "winter-synth"
  | "we-wish-you"
  | "silent-night";

export interface HolidayTrackMeta {
  id: HolidayTrackId;
  label: string;
  description: string;
}

export const HOLIDAY_TRACKS: readonly HolidayTrackMeta[] = [
  {
    id: "jingle-bells",
    label: "Jingle Bells",
    description: "Celesta & sleigh-bell chorus (public domain)",
  },
  {
    id: "winter-synth",
    label: "Winter Synth",
    description: "Original cozy 80s-style holiday synth loop",
  },
  {
    id: "we-wish-you",
    label: "We Wish You",
    description: "Traditional carol waltz (public domain)",
  },
  {
    id: "silent-night",
    label: "Silent Night",
    description: "Serene music-box lullaby (public domain)",
  },
] as const;

interface NoteEvent {
  /** Semitone/note name (e.g. "E5") or null for rest */
  note: string | null;
  /** Duration in beats */
  beats: number;
  /** Optional chord tones for pad/bass accompaniment */
  chord?: string[];
  /** Optional chord sustain duration in beats */
  chordBeats?: number;
  /** Trigger sleigh bell shimmer on this beat */
  bell?: "strong" | "soft";
  /** Optional soft synth-pop kick drum pulse */
  kick?: boolean;
  /** Optional synth bass note */
  bassNote?: string;
}

interface TrackDefinition {
  bpm: number;
  voice: "celesta" | "synth";
  filterFreq: number;
  sequence: NoteEvent[];
}

const NOTE_FREQS: Record<string, number> = {
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
};

// 1. Jingle Bells (Public Domain, 1857) — C major
const JINGLE_BELLS_SEQUENCE: NoteEvent[] = [
  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "G5", beats: 1, bell: "soft" },
  { note: "C5", beats: 1.5, bell: "strong" },
  { note: "D5", beats: 0.5 },

  { note: "E5", beats: 3, chord: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 1, bell: "soft" },

  { note: "F5", beats: 1, chord: ["F3", "C4"], bell: "strong" },
  { note: "F5", beats: 1, bell: "soft" },
  { note: "F5", beats: 1.5, bell: "strong" },
  { note: "F5", beats: 0.5 },

  { note: "F5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 1, bell: "strong" },
  { note: "E5", beats: 0.5 },
  { note: "E5", beats: 0.5 },

  { note: "E5", beats: 1, chord: ["D3", "A3"], bell: "strong" },
  { note: "D5", beats: 1, bell: "soft" },
  { note: "D5", beats: 1, bell: "strong" },
  { note: "E5", beats: 1 },

  { note: "D5", beats: 2, chord: ["G3", "D4"], bell: "strong" },
  { note: "G5", beats: 2, bell: "soft" },

  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 2, bell: "strong" },

  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "G5", beats: 1, bell: "soft" },
  { note: "C5", beats: 1.5, bell: "strong" },
  { note: "D5", beats: 0.5 },

  { note: "E5", beats: 3, chord: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 1, bell: "soft" },

  { note: "F5", beats: 1, chord: ["F3", "C4"], bell: "strong" },
  { note: "F5", beats: 1, bell: "soft" },
  { note: "F5", beats: 1.5, bell: "strong" },
  { note: "F5", beats: 0.5 },

  { note: "F5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "E5", beats: 1, bell: "soft" },
  { note: "E5", beats: 1, bell: "strong" },
  { note: "E5", beats: 0.5 },
  { note: "E5", beats: 0.5 },

  { note: "G5", beats: 1, chord: ["G3", "D4"], bell: "strong" },
  { note: "G5", beats: 1, bell: "soft" },
  { note: "F5", beats: 1, bell: "strong" },
  { note: "D5", beats: 1 },

  { note: "C5", beats: 3.5, chord: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 2.5 },
];

// 2. Original 80s-Inspired Retro Holiday Synth Loop (100% original melody)
// Warm I - vi - ii - V progression with dreamy analog pad, pulsing bass, and bell lead
const WINTER_SYNTH_SEQUENCE: NoteEvent[] = [
  // Bars 1-2: Cmaj7
  { note: "E5", beats: 1, chord: ["C4", "E4", "G4", "B4"], kick: true, bassNote: "C3", bell: "strong" },
  { note: "G5", beats: 0.5, bassNote: "C3" },
  { note: "E5", beats: 0.5, bell: "soft" },
  { note: "C5", beats: 1, kick: true, bassNote: "C3", bell: "strong" },
  { note: "D5", beats: 1, bassNote: "C3", bell: "soft" },

  { note: "E5", beats: 1.5, kick: true, bassNote: "C3", bell: "strong" },
  { note: null, beats: 0.5, bassNote: "C3" },
  { note: "G5", beats: 1, kick: true, bassNote: "C3", bell: "soft" },
  { note: "A5", beats: 1, bassNote: "C3", bell: "strong" },

  // Bars 3-4: Am7
  { note: "A5", beats: 1, chord: ["A3", "C4", "E4", "G4"], kick: true, bassNote: "A2", bell: "strong" },
  { note: "G5", beats: 0.5, bassNote: "A2" },
  { note: "E5", beats: 0.5, bell: "soft" },
  { note: "C5", beats: 1, kick: true, bassNote: "A2", bell: "strong" },
  { note: "E5", beats: 1, bassNote: "A2", bell: "soft" },

  { note: "D5", beats: 1.5, kick: true, bassNote: "A2", bell: "strong" },
  { note: "C5", beats: 0.5, bassNote: "A2" },
  { note: "A4", beats: 2, kick: true, bassNote: "A2", bell: "soft" },

  // Bars 5-6: Dm7
  { note: "F5", beats: 1, chord: ["D4", "F4", "A4", "C5"], kick: true, bassNote: "D3", bell: "strong" },
  { note: "E5", beats: 0.5, bassNote: "D3" },
  { note: "D5", beats: 0.5, bell: "soft" },
  { note: "A4", beats: 1, kick: true, bassNote: "D3", bell: "strong" },
  { note: "D5", beats: 1, bassNote: "D3", bell: "soft" },

  { note: "F5", beats: 1.5, kick: true, bassNote: "D3", bell: "strong" },
  { note: "A5", beats: 0.5, bassNote: "D3" },
  { note: "G5", beats: 2, kick: true, bassNote: "D3", bell: "soft" },

  // Bars 7-8: G6 -> turnaround
  { note: "B4", beats: 1, chord: ["G3", "B3", "D4", "E4"], kick: true, bassNote: "G2", bell: "strong" },
  { note: "D5", beats: 0.5, bassNote: "G2" },
  { note: "G5", beats: 0.5, bell: "soft" },
  { note: "F5", beats: 1, kick: true, bassNote: "G2", bell: "strong" },
  { note: "E5", beats: 1, bassNote: "G2", bell: "soft" },

  { note: "D5", beats: 2, kick: true, bassNote: "G2", bell: "strong" },
  { note: "B4", beats: 1, kick: true, bassNote: "G2", bell: "soft" },
  { note: "G4", beats: 1, bassNote: "G2" },

  // Bars 9-10: Cmaj7 sparkle lift
  { note: "G5", beats: 1, chord: ["C4", "E4", "G4", "B4"], kick: true, bassNote: "C3", bell: "strong" },
  { note: "A5", beats: 0.5, bassNote: "C3" },
  { note: "G5", beats: 0.5, bell: "soft" },
  { note: "E5", beats: 1, kick: true, bassNote: "C3", bell: "strong" },
  { note: "C6", beats: 1, bassNote: "C3", bell: "soft" },

  { note: "B5", beats: 1.5, kick: true, bassNote: "C3", bell: "strong" },
  { note: "G5", beats: 0.5, bassNote: "C3" },
  { note: "E5", beats: 2, kick: true, bassNote: "C3", bell: "soft" },

  // Bars 11-12: Am7 shimmer
  { note: "E5", beats: 1, chord: ["A3", "C4", "E4", "G4"], kick: true, bassNote: "A2", bell: "strong" },
  { note: "A5", beats: 0.5, bassNote: "A2" },
  { note: "G5", beats: 0.5, bell: "soft" },
  { note: "E5", beats: 1, kick: true, bassNote: "A2", bell: "strong" },
  { note: "D5", beats: 1, bassNote: "A2", bell: "soft" },

  { note: "C5", beats: 2, kick: true, bassNote: "A2", bell: "strong" },
  { note: "D5", beats: 1, kick: true, bassNote: "A2", bell: "soft" },
  { note: "E5", beats: 1, bassNote: "A2" },

  // Bars 13-14: Dm7 resolve
  { note: "F5", beats: 1, chord: ["D4", "F4", "A4", "C5"], chordBeats: 3.9, kick: true, bassNote: "D3", bell: "strong" },
  { note: "E5", beats: 1, bassNote: "D3", bell: "soft" },
  { note: "D5", beats: 1, kick: true, bassNote: "D3", bell: "strong" },
  { note: "C5", beats: 1, bassNote: "D3", bell: "soft" },

  // Bars 15-16: G -> C breathing cadence
  { note: "D5", beats: 1.5, chord: ["G3", "B3", "D4"], chordBeats: 3.9, kick: true, bassNote: "G2", bell: "strong" },
  { note: "F5", beats: 0.5, bassNote: "G2" },
  { note: "E5", beats: 1, kick: true, bassNote: "G2", bell: "soft" },
  { note: "D5", beats: 1, bassNote: "G2" },

  { note: "C5", beats: 3, chord: ["C4", "E4", "G4"], chordBeats: 3.8, kick: true, bassNote: "C3", bell: "strong" },
  { note: null, beats: 1 },
];

// 3. We Wish You a Merry Christmas (Public Domain, Traditional) — C major, 3/4
const WE_WISH_YOU_SEQUENCE: NoteEvent[] = [
  { note: "G4", beats: 1, bell: "soft" },

  { note: "C5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "C5", beats: 0.5 },
  { note: "D5", beats: 0.5 },
  { note: "C5", beats: 0.5, bell: "soft" },
  { note: "B4", beats: 0.5 },

  { note: "A4", beats: 1, chord: ["A3", "E4"], bell: "strong" },
  { note: "A4", beats: 1, bell: "soft" },
  { note: "A4", beats: 1 },

  { note: "D5", beats: 1, chord: ["D3", "A3"], bell: "strong" },
  { note: "D5", beats: 0.5 },
  { note: "E5", beats: 0.5 },
  { note: "D5", beats: 0.5, bell: "soft" },
  { note: "C5", beats: 0.5 },

  { note: "B4", beats: 1, chord: ["G3", "D4"], bell: "strong" },
  { note: "G4", beats: 1, bell: "soft" },
  { note: "G4", beats: 1 },

  { note: "E5", beats: 1, chord: ["E3", "B3"], bell: "strong" },
  { note: "E5", beats: 0.5 },
  { note: "F5", beats: 0.5 },
  { note: "E5", beats: 0.5, bell: "soft" },
  { note: "D5", beats: 0.5 },

  { note: "C5", beats: 1, chord: ["F3", "C4"], bell: "strong" },
  { note: "A4", beats: 1, bell: "soft" },
  { note: "G4", beats: 0.5 },
  { note: "G4", beats: 0.5 },

  { note: "A4", beats: 1, chord: ["D3", "A3"], bell: "strong" },
  { note: "D5", beats: 1, chord: ["G3", "D4"], bell: "soft" },
  { note: "B4", beats: 1 },

  { note: "C5", beats: 2, chord: ["C3", "G3"], bell: "strong" },
  { note: "G4", beats: 1, bell: "soft" },

  // Good tidings we bring...
  { note: "C5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "C5", beats: 1, bell: "soft" },
  { note: "C5", beats: 1 },

  { note: "B4", beats: 2, chord: ["G3", "D4"], bell: "strong" },
  { note: "B4", beats: 1, bell: "soft" },

  { note: "C5", beats: 1, chord: ["A3", "E4"], bell: "strong" },
  { note: "B4", beats: 1, bell: "soft" },
  { note: "A4", beats: 1 },

  { note: "G4", beats: 2, chord: ["G3", "D4"], bell: "strong" },
  { note: "D5", beats: 1, bell: "soft" },

  { note: "E5", beats: 1, chord: ["C3", "G3"], bell: "strong" },
  { note: "D5", beats: 0.5 },
  { note: "D5", beats: 0.5 },
  { note: "C5", beats: 1, bell: "soft" },

  { note: "G5", beats: 1, chord: ["F3", "C4"], bell: "strong" },
  { note: "G4", beats: 1, bell: "soft" },
  { note: "G4", beats: 0.5 },
  { note: "G4", beats: 0.5 },

  { note: "A4", beats: 1, chord: ["D3", "A3"], bell: "strong" },
  { note: "D5", beats: 1, chord: ["G3", "D4"], bell: "soft" },
  { note: "B4", beats: 1 },

  { note: "C5", beats: 2.5, chord: ["C3", "G3"], bell: "strong" },
  { note: null, beats: 1.5 },
];

// 4. Silent Night (Public Domain, 1818) — C major, calm 3/4 music box
const SILENT_NIGHT_SEQUENCE: NoteEvent[] = [
  { note: "G4", beats: 1.5, chord: ["C3", "G3"] },
  { note: "A4", beats: 0.5 },
  { note: "G4", beats: 1 },
  { note: "E4", beats: 3 },

  { note: "G4", beats: 1.5, chord: ["C3", "G3"] },
  { note: "A4", beats: 0.5 },
  { note: "G4", beats: 1 },
  { note: "E4", beats: 3 },

  { note: "D5", beats: 2, chord: ["G3", "D4"] },
  { note: "D5", beats: 1 },
  { note: "B4", beats: 3 },

  { note: "C5", beats: 2, chord: ["C3", "G3"] },
  { note: "C5", beats: 1 },
  { note: "G4", beats: 3 },

  { note: "A4", beats: 2, chord: ["F3", "C4"] },
  { note: "A4", beats: 1 },
  { note: "C5", beats: 1.5 },
  { note: "B4", beats: 0.5 },
  { note: "A4", beats: 1 },

  { note: "G4", beats: 1.5, chord: ["C3", "G3"] },
  { note: "A4", beats: 0.5 },
  { note: "G4", beats: 1 },
  { note: "E4", beats: 3 },

  { note: "A4", beats: 2, chord: ["F3", "C4"] },
  { note: "A4", beats: 1 },
  { note: "C5", beats: 1.5 },
  { note: "B4", beats: 0.5 },
  { note: "A4", beats: 1 },

  { note: "G4", beats: 1.5, chord: ["C3", "G3"] },
  { note: "A4", beats: 0.5 },
  { note: "G4", beats: 1 },
  { note: "E4", beats: 3 },

  { note: "D5", beats: 2, chord: ["G3", "D4"] },
  { note: "D5", beats: 1 },
  { note: "F5", beats: 1.5 },
  { note: "D5", beats: 0.5 },
  { note: "B4", beats: 1 },

  { note: "C5", beats: 3, chord: ["C3", "G3"] },
  { note: "E5", beats: 3 },

  { note: "C5", beats: 1.5, chord: ["C3", "G3"] },
  { note: "G4", beats: 0.5 },
  { note: "E4", beats: 1 },

  { note: "G4", beats: 1.5, chord: ["G3", "D4"] },
  { note: "F4", beats: 0.5 },
  { note: "D4", beats: 1 },

  { note: "C4", beats: 4, chord: ["C3", "G3"] },
  { note: null, beats: 2 },
];

const TRACK_DEFINITIONS: Record<HolidayTrackId, TrackDefinition> = {
  "jingle-bells": {
    bpm: 132,
    voice: "celesta",
    filterFreq: 3400,
    sequence: JINGLE_BELLS_SEQUENCE,
  },
  "winter-synth": {
    bpm: 112,
    voice: "synth",
    filterFreq: 2100,
    sequence: WINTER_SYNTH_SEQUENCE,
  },
  "we-wish-you": {
    bpm: 134,
    voice: "celesta",
    filterFreq: 3200,
    sequence: WE_WISH_YOU_SEQUENCE,
  },
  "silent-night": {
    bpm: 88,
    voice: "celesta",
    filterFreq: 2400,
    sequence: SILENT_NIGHT_SEQUENCE,
  },
};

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
  private currentTrackId: HolidayTrackId = "winter-synth";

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

      filter.type = "lowpass";
      filter.frequency.value = TRACK_DEFINITIONS[this.currentTrackId].filterFreq;
      filter.Q.value = 0.7;

      delay.delayTime.value = 0.26;
      feedback.gain.value = 0.22;
      wet.gain.value = 0.16;

      master.gain.value = 0;

      // Dry path
      filter.connect(master);
      // Wet echo shimmer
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

    const oscMain = ctx.createOscillator();
    oscMain.type = "sine";
    oscMain.frequency.setValueAtTime(freq, startTime);
    oscMain.connect(noteGain);

    const oscHarm = ctx.createOscillator();
    const harmGain = ctx.createGain();
    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, startTime);
    harmGain.gain.value = 0.14;
    oscHarm.connect(harmGain);
    harmGain.connect(noteGain);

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

  private scheduleSynthLeadNote(freq: number, startTime: number, duration: number) {
    const ctx = this.ctx;
    const dest = this.lowpassFilter;
    if (!ctx || !dest) return;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(0.22, startTime + 0.014);
    noteGain.gain.exponentialRampToValueAtTime(0.055, startTime + Math.min(0.38, duration * 0.72));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.2);
    noteGain.connect(dest);

    // Vintage 80s dual detuned synth-bell voices
    const oscA = ctx.createOscillator();
    oscA.type = "triangle";
    oscA.frequency.setValueAtTime(freq, startTime);
    oscA.detune.setValueAtTime(-5, startTime);
    oscA.connect(noteGain);

    const oscB = ctx.createOscillator();
    const bGain = ctx.createGain();
    oscB.type = "sine";
    oscB.frequency.setValueAtTime(freq, startTime);
    oscB.detune.setValueAtTime(5, startTime);
    bGain.gain.value = 0.85;
    oscB.connect(bGain);
    bGain.connect(noteGain);

    const oscBell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    oscBell.type = "sine";
    oscBell.frequency.setValueAtTime(freq * 2, startTime);
    bellGain.gain.value = 0.14;
    oscBell.connect(bellGain);
    bellGain.connect(noteGain);

    this.trackNode(oscA);
    this.trackNode(oscB);
    this.trackNode(oscBell);

    const stopAt = startTime + duration + 0.24;
    oscA.start(startTime);
    oscB.start(startTime);
    oscBell.start(startTime);
    oscA.stop(stopAt);
    oscB.stop(stopAt);
    oscBell.stop(stopAt);
  }

  private scheduleWarmPad(notes: string[], startTime: number, duration: number, isSynth: boolean) {
    const ctx = this.ctx;
    const dest = this.lowpassFilter;
    if (!ctx || !dest) return;

    const padGain = ctx.createGain();
    const peak = isSynth ? 0.055 : 0.11;
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(peak, startTime + (isSynth ? 0.18 : 0.04));
    padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    padGain.connect(dest);

    notes.forEach((n) => {
      const freq = NOTE_FREQS[n];
      if (!freq) return;
      const osc = ctx.createOscillator();
      osc.type = isSynth ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      if (isSynth) {
        osc.detune.setValueAtTime((Math.random() - 0.5) * 8, startTime);
      }
      osc.connect(padGain);
      this.trackNode(osc);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.06);
    });
  }

  private scheduleSynthBass(note: string, startTime: number, duration: number) {
    const ctx = this.ctx;
    const dest = this.lowpassFilter;
    const freq = NOTE_FREQS[note];
    if (!ctx || !dest || !freq) return;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(0.18, startTime + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.42, duration * 0.9));
    g.connect(dest);

    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);
    osc.connect(g);
    this.trackNode(osc);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }

  private scheduleSoftKick(startTime: number) {
    const ctx = this.ctx;
    const dest = this.masterGain;
    if (!ctx || !dest) return;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, startTime);
    osc.frequency.exponentialRampToValueAtTime(46, startTime + 0.11);

    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(0.18, startTime + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

    osc.connect(g);
    g.connect(dest);
    this.trackNode(osc);
    osc.start(startTime);
    osc.stop(startTime + 0.18);
  }

  private scheduleSleighBell(startTime: number, strength: "strong" | "soft") {
    const ctx = this.ctx;
    const dest = this.masterGain;
    const buffer = this.bellNoiseBuffer;
    if (!ctx || !dest || !buffer) return;

    const level = strength === "strong" ? 0.13 : 0.07;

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

    const track = TRACK_DEFINITIONS[this.currentTrackId];
    const beatDur = 60 / track.bpm;

    while (this.nextNoteTime < this.ctx.currentTime + LOOKAHEAD_SECONDS) {
      const event = track.sequence[this.stepIndex];
      const dur = event.beats * beatDur;

      if (event.note && NOTE_FREQS[event.note]) {
        if (track.voice === "synth") {
          this.scheduleSynthLeadNote(NOTE_FREQS[event.note], this.nextNoteTime, dur);
        } else {
          this.scheduleCelestaNote(NOTE_FREQS[event.note], this.nextNoteTime, dur);
        }
      }
      if (event.chord) {
        const chordDur = event.chordBeats
          ? beatDur * event.chordBeats
          : track.voice === "synth"
          ? beatDur * 7.8
          : dur * 2.2;
        this.scheduleWarmPad(event.chord, this.nextNoteTime, chordDur, track.voice === "synth");
      }
      if (event.bassNote) {
        this.scheduleSynthBass(event.bassNote, this.nextNoteTime, dur);
      }
      if (event.kick) {
        this.scheduleSoftKick(this.nextNoteTime);
      }
      if (event.bell) {
        this.scheduleSleighBell(this.nextNoteTime, event.bell);
      }

      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % track.sequence.length;
    }

    this.schedulerTimer = window.setTimeout(this.runScheduler, SCHEDULER_INTERVAL_MS);
  };

  /**
   * Must be called directly inside a user gesture handler (click/tap).
   */
  public async start(initialVolume?: number, trackId?: HolidayTrackId): Promise<boolean> {
    if (typeof initialVolume === "number") {
      this.volume = Math.max(0, Math.min(1, initialVolume));
    }
    if (trackId) {
      this.currentTrackId = trackId;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.lowpassFilter) return false;

    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
    } catch {
      return false;
    }

    this.lowpassFilter.frequency.setValueAtTime(
      TRACK_DEFINITIONS[this.currentTrackId].filterFreq,
      ctx.currentTime
    );

    if (this.running) {
      this.setVolume(this.volume);
      return true;
    }

    this.running = true;
    this.stepIndex = 0;
    this.nextNoteTime = ctx.currentTime + 0.06;

    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.65, ctx.currentTime + 0.25);

    this.runScheduler();
    return true;
  }

  /**
   * Smoothly switches track; if already playing, cleanly restarts scheduler on the new song.
   */
  public async setTrack(
    trackId: HolidayTrackId,
    shouldStartIfStopped = false,
    nextVolume?: number
  ): Promise<boolean> {
    this.currentTrackId = trackId;
    if (typeof nextVolume === "number") {
      this.volume = Math.max(0, Math.min(1, nextVolume));
    }

    if (this.running) {
      this.stopNodesOnly();
      const ctx = this.ctx;
      if (ctx && this.lowpassFilter && this.masterGain) {
        this.lowpassFilter.frequency.setValueAtTime(
          TRACK_DEFINITIONS[trackId].filterFreq,
          ctx.currentTime
        );
        this.stepIndex = 0;
        this.nextNoteTime = ctx.currentTime + 0.06;
        this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(this.volume * 0.65, ctx.currentTime + 0.18);
        this.runScheduler();
        return true;
      }
    }

    if (shouldStartIfStopped) {
      return this.start(this.volume, trackId);
    }

    return false;
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (!this.ctx || !this.masterGain || !this.running) return;
    try {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.65, this.ctx.currentTime, 0.03);
    } catch {
      // Ignore teardown timing races
    }
  }

  public isRunning(): boolean {
    return this.running;
  }

  private stopNodesOnly() {
    if (this.schedulerTimer !== null) {
      window.clearTimeout(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    this.activeNodes.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Node may have already ended
      }
    });
    this.activeNodes.clear();
  }

  public stop() {
    this.running = false;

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

    this.stopNodesOnly();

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
