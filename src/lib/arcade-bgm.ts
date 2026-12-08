/**
 * Warm Lo-Fi Retro-Arcade Lounge BGM Synthesizer (Web Audio API).
 * Zero external audio assets: 8-bar Fmaj9 -> Em7 -> Dm9 -> Cmaj9 / G6/9 -> Am9
 * progression at 96 BPM with detuned electric-piano pads, mellow sub bass,
 * dotted-eighth tape-echo arcade plucks, and light swung lo-fi percussion.
 */

const BPM = 96;
const STEP_SEC = 60 / BPM / 4; // 16th note = 0.15625s
const SWING_SEC = 0.014;
const LOOKAHEAD_MS = 90;
const SCHEDULE_AHEAD_SEC = 0.28;
const TARGET_VOLUME = 0.26;

interface BarSpec {
  bass: number;
  pad: readonly number[];
  melody: Readonly<Record<number, number>>;
}

// Note frequencies (Hz) in C major / A minor
const N = {
  C2: 65.41,
  D2: 73.42,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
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
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
} as const;

const PROGRESSION: readonly BarSpec[] = [
  // Bar 1: Fmaj9
  {
    bass: N.F2,
    pad: [N.F3, N.A3, N.C4, N.E4, N.G4],
    melody: { 0: N.E5, 3: N.G5, 6: N.A5, 10: N.G5, 12: N.E5 },
  },
  // Bar 2: Em7
  {
    bass: N.E2,
    pad: [N.E3, N.G3, N.B3, N.D4, N.G4],
    melody: { 0: N.D5, 4: N.B4, 8: N.E5, 11: N.G5, 14: N.D5 },
  },
  // Bar 3: Dm9
  {
    bass: N.D2,
    pad: [N.D3, N.F3, N.A3, N.C4, N.E4],
    melody: { 0: N.C5, 3: N.E5, 6: N.A5, 10: N.G5, 13: N.E5 },
  },
  // Bar 4: Cmaj9 (breathing bar)
  {
    bass: N.C2,
    pad: [N.C3, N.E3, N.G3, N.B3, N.D4],
    melody: { 0: N.D5, 2: N.E5, 6: N.G5 },
  },
  // Bar 5: Fmaj9 (lift)
  {
    bass: N.F2,
    pad: [N.F3, N.A3, N.C4, N.E4, N.G4],
    melody: { 0: N.A5, 3: N.G5, 6: N.E5, 10: N.C5, 12: N.E5 },
  },
  // Bar 6: G6/9
  {
    bass: N.G2,
    pad: [N.G3, N.B3, N.D4, N.E4, N.A4],
    melody: { 0: N.D5, 4: N.E5, 7: N.G5, 10: N.A5, 14: N.B5 },
  },
  // Bar 7: Am9
  {
    bass: N.A2,
    pad: [N.A3, N.C4, N.E4, N.G4, N.B4],
    melody: { 0: N.C6, 3: N.B5, 6: N.G5, 10: N.E5, 13: N.G5 },
  },
  // Bar 8: G9sus4 turnaround
  {
    bass: N.G2,
    pad: [N.G3, N.C4, N.D4, N.F4, N.A4],
    melody: { 0: N.A5, 4: N.G5, 8: N.E5, 12: N.D5 },
  },
];

const TOTAL_STEPS = PROGRESSION.length * 16;

export interface ArcadeBgmController {
  start: () => void;
  stop: () => void;
  setDucked: (ducked: boolean) => void;
  isRunning: () => boolean;
}

export function createArcadeBgm(ctx: AudioContext): ArcadeBgmController {
  // Master warmth bus
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

  const warmthFilter = ctx.createBiquadFilter();
  warmthFilter.type = "lowpass";
  warmthFilter.frequency.setValueAtTime(2800, ctx.currentTime);
  warmthFilter.Q.setValueAtTime(0.55, ctx.currentTime);

  warmthFilter.connect(masterGain);
  masterGain.connect(ctx.destination);

  // Dotted-eighth tape echo bus for sparkly arcade plucks
  const delayNode = ctx.createDelay(1.0);
  delayNode.delayTime.setValueAtTime(STEP_SEC * 3, ctx.currentTime);

  const delayFilter = ctx.createBiquadFilter();
  delayFilter.type = "lowpass";
  delayFilter.frequency.setValueAtTime(1750, ctx.currentTime);

  const delayFeedback = ctx.createGain();
  delayFeedback.gain.setValueAtTime(0.28, ctx.currentTime);

  const delayWet = ctx.createGain();
  delayWet.gain.setValueAtTime(0.28, ctx.currentTime);

  delayNode.connect(delayFilter);
  delayFilter.connect(delayFeedback);
  delayFeedback.connect(delayNode);
  delayFilter.connect(delayWet);
  delayWet.connect(warmthFilter);

  // Reusable short white-noise buffer for lo-fi hats & brush snare
  const noiseLength = Math.floor(ctx.sampleRate * 0.06);
  const noiseBuffer = ctx.createBuffer(1, noiseLength, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLength; i++) {
    noiseData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLength * 0.35));
  }

  let running = false;
  let ducked = false;
  let timerId: number | null = null;
  let currentStep = 0;
  let nextStepTime = 0;

  const schedulePadChord = (notes: readonly number[], time: number, barDur: number) => {
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, time);
    chordGain.gain.linearRampToValueAtTime(0.052, time + 0.35);
    chordGain.gain.setValueAtTime(0.044, time + barDur - 0.38);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, time + barDur + 0.08);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(1050, time);
    padFilter.frequency.linearRampToValueAtTime(1450, time + barDur * 0.5);
    padFilter.frequency.linearRampToValueAtTime(980, time + barDur);

    padFilter.connect(chordGain);
    chordGain.connect(warmthFilter);

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      // Subtle analog chorus detune
      osc.detune.setValueAtTime(i % 2 === 0 ? -4.5 : 4.5, time);
      osc.frequency.setValueAtTime(freq, time);
      osc.connect(padFilter);
      osc.start(time);
      osc.stop(time + barDur + 0.12);
    });
  };

  const scheduleBass = (freq: number, time: number, duration: number, accent: number) => {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);
    sub.type = "sine";
    sub.frequency.setValueAtTime(freq * 2, time);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.18, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.17 * accent, time + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    sub.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(warmthFilter);

    osc.start(time);
    sub.start(time);
    osc.stop(time + duration + 0.03);
    sub.stop(time + duration + 0.03);
  };

  const schedulePluck = (freq: number, time: number) => {
    const osc = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const gain = ctx.createGain();
    const shimmerGain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);

    shimmer.type = "sine";
    shimmer.frequency.setValueAtTime(freq * 2, time);
    shimmerGain.gain.setValueAtTime(0.16, time);

    const dur = 0.38;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.085, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(gain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(gain);

    gain.connect(warmthFilter);
    gain.connect(delayNode);

    osc.start(time);
    shimmer.start(time);
    osc.stop(time + dur + 0.03);
    shimmer.stop(time + dur + 0.03);
  };

  const scheduleKick = (time: number, level = 1) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(108, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.11);

    gain.gain.setValueAtTime(0.18 * level, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);

    osc.connect(gain);
    gain.connect(warmthFilter);
    osc.start(time);
    osc.stop(time + 0.18);
  };

  const scheduleRim = (time: number) => {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(2100, time);
    bp.Q.setValueAtTime(1.8, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(warmthFilter);
    src.start(time);
  };

  const scheduleHat = (time: number, accent: number) => {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.setValueAtTime(6400, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.024 * accent, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(warmthFilter);
    src.start(time);
  };

  const scheduleStep = (stepIndex: number, rawTime: number) => {
    const barIdx = Math.floor(stepIndex / 16) % PROGRESSION.length;
    const stepInBar = stepIndex % 16;
    const bar = PROGRESSION[barIdx];
    const time = stepInBar % 2 === 1 ? rawTime + SWING_SEC : rawTime;

    // Warm Rhodes pad on beat 1 of each bar
    if (stepInBar === 0) {
      schedulePadChord(bar.pad, time, STEP_SEC * 16);
    }

    // Mellow groove bass
    if (stepInBar === 0) {
      scheduleBass(bar.bass, time, STEP_SEC * 5.2, 1.0);
    } else if (stepInBar === 6) {
      scheduleBass(bar.bass, time, STEP_SEC * 3.5, 0.78);
    } else if (stepInBar === 10) {
      scheduleBass(bar.bass * 1.5, time, STEP_SEC * 2.4, 0.65);
    } else if (stepInBar === 14 && barIdx % 2 === 1) {
      scheduleBass(bar.bass, time, STEP_SEC * 1.8, 0.6);
    }

    // Sparkly arcade pluck melody
    const note = bar.melody[stepInBar];
    if (note) {
      schedulePluck(note, time);
    }

    // Lo-fi percussion groove
    if (stepInBar === 0 || stepInBar === 10) {
      scheduleKick(time, stepInBar === 0 ? 1.0 : 0.72);
    }
    if (stepInBar === 4 || stepInBar === 12) {
      scheduleRim(time);
    }
    if (stepInBar % 2 === 0) {
      scheduleHat(time, stepInBar % 4 === 2 ? 1.0 : 0.55);
    }
  };

  const schedulerTick = () => {
    if (!running || ctx.state !== "running") return;
    while (nextStepTime < ctx.currentTime + SCHEDULE_AHEAD_SEC) {
      scheduleStep(currentStep, nextStepTime);
      nextStepTime += STEP_SEC;
      currentStep = (currentStep + 1) % TOTAL_STEPS;
    }
  };

  const rampVolume = (target: number, durationSec: number) => {
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, target), now + durationSec);
  };

  const start = () => {
    if (running) return;
    running = true;
    nextStepTime = ctx.currentTime + 0.06;
    rampVolume(ducked ? 0.0001 : TARGET_VOLUME, 0.55);
    schedulerTick();
    timerId = window.setInterval(schedulerTick, LOOKAHEAD_MS);
  };

  const stop = () => {
    if (!running) return;
    running = false;
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
    rampVolume(0.0001, 0.25);
  };

  const setDucked = (nextDucked: boolean) => {
    ducked = nextDucked;
    if (!running) return;
    rampVolume(ducked ? 0.0001 : TARGET_VOLUME, 0.35);
  };

  return {
    start,
    stop,
    setDucked,
    isRunning: () => running,
  };
}
