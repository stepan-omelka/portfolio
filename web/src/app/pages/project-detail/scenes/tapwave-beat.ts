/** Plays a kick on every beat and a hi-hat between the beats, the first kick `startsIn` ms from now. */
export function playBeat(
  context: AudioContext,
  { startsIn, beat, beats }: { startsIn: number; beat: number; beats: number },
): void {
  const start = context.currentTime + startsIn / 1000;
  for (let half = 0; half < beats * 2 - 1; half++) {
    const time = start + (half * beat) / 2000;
    if (half % 2 === 0) {
      playTone(context, { time, type: 'sine', from: 150, to: 48, volume: 0.28, length: 0.2 });
    } else {
      playTone(context, {
        time,
        type: 'square',
        from: 5200,
        to: 5200,
        volume: 0.012,
        length: 0.04,
      });
    }
  }
}

function playTone(
  context: AudioContext,
  tone: {
    time: number;
    type: OscillatorType;
    from: number;
    to: number;
    volume: number;
    length: number;
  },
): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = tone.type;
  oscillator.frequency.setValueAtTime(tone.from, tone.time);
  oscillator.frequency.exponentialRampToValueAtTime(tone.to, tone.time + tone.length / 2);
  gain.gain.setValueAtTime(tone.volume, tone.time);
  gain.gain.exponentialRampToValueAtTime(0.001, tone.time + tone.length);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(tone.time);
  oscillator.stop(tone.time + tone.length);
}
