import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { Project } from '../../../core/models';
import { ProjectIntro } from '../project-intro';
import { playBeat } from './tapwave-beat';

type Judgement = 300 | 100 | 50 | 0;

type Game =
  | { readonly status: 'idle' }
  /** `startedAt` is when the first circle is due, on the clock of `performance.now()`. */
  | { readonly status: 'playing'; readonly startedAt: number }
  | { readonly status: 'finished' };

interface Circle {
  readonly index: number;
  /** Position on the field, in percent of its width and height. */
  readonly x: number;
  readonly y: number;
  readonly label: number;
  readonly color: string;
}

/** Times in milliseconds. */
const BEAT = 520;
const LEAD_IN = 2 * BEAT;
const APPROACH = 950;
const HIT_WINDOWS: readonly { readonly within: number; readonly judgement: Judgement }[] = [
  { within: 65, judgement: 300 },
  { within: 115, judgement: 100 },
  { within: 200, judgement: 50 },
];
const LATEST_HIT = 200;
const VERDICT_SHOWN = 500;

const COLORS = ['#ffb347', '#a78bfa', '#38e8ff'];
const CIRCLES: readonly Circle[] = [
  [50, 46],
  [66, 34],
  [80, 50],
  [62, 66],
  [44, 74],
  [26, 60],
  [18, 38],
  [34, 24],
  [52, 34],
].map(([x, y], index) => ({
  index,
  x,
  y,
  label: (index % 3) + 1,
  color: COLORS[Math.floor(index / 3)],
}));

function longestCombo(judgements: readonly Judgement[]): number {
  const combos = judgements.reduce<number[]>(
    (counts, judgement) => [...counts, judgement ? (counts.at(-1) ?? 0) + 1 : 0],
    [],
  );
  return Math.max(0, ...combos);
}

/** A few seconds of the game: hit each circle when its approach ring closes on it. */
@Component({
  selector: 'app-tapwave-scene',
  imports: [ProjectIntro],
  host: { '(window:keydown)': 'onKey($event)' },
  template: `
    <div class="container layout">
      <app-project-intro [project]="project()" />
      <div class="field" role="group" aria-label="Short sample of the game">
        @switch (game().status) {
          @case ('idle') {
            @for (circle of preview; track circle.index) {
              <span
                class="circle"
                aria-hidden="true"
                [style.left.%]="circle.x"
                [style.top.%]="circle.y"
                [style.--color]="circle.color"
                [style.opacity]="1 - circle.index * 0.3"
              >
                {{ circle.label }}
                <span class="ring" [style.scale]="1.35 + circle.index * 0.45"></span>
              </span>
            }
            <button
              type="button"
              class="circle"
              aria-label="Start the sample"
              [style.left.%]="first.x"
              [style.top.%]="first.y"
              [style.--color]="first.color"
              (click)="start()"
            >
              {{ first.label }}
              <span class="ring" [style.scale]="1.35"></span>
            </button>
            <p class="hint">Hit circle 1 to start. It has sound.</p>
          }
          @case ('playing') {
            <p class="status">
              <span>Hit when the ring closes</span><span>{{ combo() }}×</span>
            </p>
            @for (circle of visible(); track circle.index) {
              <button
                type="button"
                class="circle"
                [style.left.%]="circle.x"
                [style.top.%]="circle.y"
                [style.z-index]="circles.length - circle.index"
                [style.--color]="circle.color"
                [style.opacity]="circle.opacity"
                (pointerdown)="hit(circle.index)"
              >
                {{ circle.label }}
                <span class="ring" [style.scale]="circle.ring"></span>
              </button>
            }
            @for (verdict of verdicts(); track verdict.circle.index) {
              <span
                class="verdict"
                aria-hidden="true"
                [class.miss]="!verdict.judgement"
                [style.left.%]="verdict.circle.x"
                [style.top.%]="verdict.circle.y"
                >{{ verdict.judgement || 'Miss' }}</span
              >
            }
          }
          @case ('finished') {
            <div class="result" role="status">
              <strong>{{ accuracy() }}%</strong>
              <span>accuracy, longest combo {{ longest() }} of {{ circles.length }}</span>
              <button type="button" class="again" (click)="start()">Play again</button>
            </div>
          }
        }
      </div>
    </div>
  `,
  styleUrl: './tapwave-scene.scss',
})
export class TapwaveScene {
  readonly project = input.required<Project>();

  protected readonly circles = CIRCLES;
  protected readonly first = CIRCLES[0];
  /** Drawn from the last to the first, so that earlier circles lie on top. */
  protected readonly preview = [CIRCLES[2], CIRCLES[1]];

  protected readonly game = signal<Game>({ status: 'idle' });
  private readonly now = signal(0);
  /** One entry per circle in order, with the time it was judged. */
  private readonly judged = signal<
    readonly { readonly judgement: Judgement; readonly at: number }[]
  >([]);

  private readonly judgements = computed(() => this.judged().map(({ judgement }) => judgement));
  protected readonly longest = computed(() => longestCombo(this.judgements()));
  protected readonly combo = computed(() => {
    const lastMiss = this.judgements().lastIndexOf(0);
    return this.judgements().length - lastMiss - 1;
  });
  protected readonly accuracy = computed(() => {
    const points = this.judgements().reduce<number>((sum, judgement) => sum + judgement, 0);
    return ((points / (300 * CIRCLES.length)) * 100).toFixed(1);
  });

  protected readonly visible = computed(() =>
    CIRCLES.slice(this.judged().length)
      .map((circle) => ({ ...circle, wait: this.dueAt(circle.index) - this.now() }))
      .filter(({ wait }) => wait < APPROACH)
      .map(({ wait, ...circle }) => ({
        ...circle,
        ring: 1 + (Math.max(0, wait) / APPROACH) * 2.2,
        opacity: Math.min(1, (1 - wait / APPROACH) * 3),
      })),
  );
  protected readonly verdicts = computed(() =>
    this.judged()
      .map(({ judgement, at }, index) => ({ circle: CIRCLES[index], judgement, at }))
      .filter(({ at }) => this.now() - at < VERDICT_SHOWN),
  );

  private frame = 0;
  private audio: AudioContext | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      cancelAnimationFrame(this.frame);
      void this.audio?.close();
    });
  }

  protected start(): void {
    const now = performance.now();
    this.now.set(now);
    this.judged.set([]);
    this.game.set({ status: 'playing', startedAt: now + LEAD_IN });
    if ('AudioContext' in window) {
      this.audio ??= new AudioContext();
      void this.audio.resume();
      playBeat(this.audio, { startsIn: LEAD_IN, beat: BEAT, beats: CIRCLES.length });
    }
    this.frame = requestAnimationFrame(() => this.tick());
  }

  protected onKey(event: KeyboardEvent): void {
    if (/^[zx]$/i.test(event.key) && !event.repeat && !event.ctrlKey && !event.metaKey) {
      this.hit(this.judged().length);
    }
  }

  /** Circles are judged in order, and a hit too early to count leaves the circle in play. */
  protected hit(index: number): void {
    if (this.game().status !== 'playing' || index !== this.judged().length) {
      return;
    }
    const offset = Math.abs(performance.now() - this.dueAt(index));
    const hit = HIT_WINDOWS.find(({ within }) => offset <= within);
    if (hit) {
      this.judge(hit.judgement);
    }
  }

  private judge(judgement: Judgement): void {
    this.judged.update((judged) => [...judged, { judgement, at: performance.now() }]);
  }

  private dueAt(index: number): number {
    const game = this.game();
    return game.status === 'playing' ? game.startedAt + index * BEAT : Infinity;
  }

  private tick(): void {
    const now = performance.now();
    this.now.set(now);
    if (this.judged().length < CIRCLES.length) {
      if (now - this.dueAt(this.judged().length) > LATEST_HIT) {
        this.judge(0);
      }
    } else if (this.verdicts().length === 0) {
      this.game.set({ status: 'finished' });
      return;
    }
    this.frame = requestAnimationFrame(() => this.tick());
  }
}
