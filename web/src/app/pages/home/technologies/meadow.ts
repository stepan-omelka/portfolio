/** One generation of a plant, as the `d` of an SVG path. */
type Generation = string;

export interface Plant {
  /** The oldest first: the stem, then branches of branches. */
  readonly generations: readonly Generation[];
  /** Dots at the tips, as zero-length lines for a round stroke. */
  readonly flowers: string;
  readonly flowerColor: string;
  readonly x: number;
  readonly y: number;
}

interface Seed {
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly rewrites: number;
  readonly angle: number;
  readonly flowerColor: string;
}

/** An L-system: every `A` of the plant is rewritten to this, again and again. */
export const RULE = 'f[lA][rA]fA';

const SEEDS: readonly Seed[] = [
  { x: 26, y: 226, size: 21, rewrites: 4, angle: 27, flowerColor: '#e5484d' },
  { x: 70, y: 222, size: 15, rewrites: 3, angle: 34, flowerColor: '#ffffff' },
  { x: 106, y: 219, size: 27, rewrites: 5, angle: 23, flowerColor: '#f5b820' },
  { x: 152, y: 217, size: 16, rewrites: 3, angle: 36, flowerColor: '#8e6be8' },
  { x: 192, y: 217, size: 22, rewrites: 4, angle: 30, flowerColor: '#ffffff' },
  { x: 232, y: 218, size: 17, rewrites: 3, angle: 26, flowerColor: '#e5484d' },
  { x: 276, y: 220, size: 29, rewrites: 5, angle: 25, flowerColor: '#8e6be8' },
  { x: 322, y: 223, size: 15, rewrites: 3, angle: 35, flowerColor: '#f5b820' },
  { x: 364, y: 226, size: 23, rewrites: 4, angle: 28, flowerColor: '#e5484d' },
];

/** Each generation is this much shorter than the one before. */
const SHRINK = 0.66;

/** Random numbers from 0 to 1, the same on every visit (the Lehmer generator). */
function randomFrom(seed: number): () => number {
  let state = seed;
  return () => (state = (state * 48271) % 2147483647) / 2147483647;
}

/** Rewrites and draws the plant in one go: the turtle grows an `A` by following the rule. */
function grow(seed: Seed, index: number): Plant {
  const random = randomFrom(index + 11);
  const generations: string[] = Array.from({ length: seed.rewrites }, () => '');
  let flowers = '';

  function follow(x: number, y: number, heading: number, generation: number): void {
    if (generation === seed.rewrites) {
      flowers += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
      return;
    }
    const saved: { x: number; y: number; heading: number }[] = [];
    for (const symbol of RULE) {
      switch (symbol) {
        case 'f': {
          const length = seed.size * SHRINK ** generation * (0.8 + 0.4 * random());
          const from = `M${x.toFixed(1)} ${y.toFixed(1)}`;
          heading += (random() - 0.5) * 12;
          x += length * Math.sin((heading * Math.PI) / 180);
          y -= length * Math.cos((heading * Math.PI) / 180);
          generations[generation] += `${from}L${x.toFixed(1)} ${y.toFixed(1)}`;
          break;
        }
        case 'l':
          heading -= seed.angle;
          break;
        case 'r':
          heading += seed.angle;
          break;
        case '[':
          saved.push({ x, y, heading });
          break;
        case ']':
          ({ x, y, heading } = saved.pop()!);
          break;
        case 'A':
          follow(x, y, heading, generation + 1);
          break;
      }
    }
  }

  follow(0, 0, 0, 0);
  return { generations, flowers, flowerColor: seed.flowerColor, x: seed.x, y: seed.y };
}

export const MEADOW: readonly Plant[] = SEEDS.map(grow);
