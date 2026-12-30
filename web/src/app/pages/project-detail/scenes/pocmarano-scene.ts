import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Project } from '../../../core/models';
import { ProjectIntro } from '../project-intro';
import { drawStroke, loopyLine, Point, Stroke } from './scribble';

/** The colors of the lines under the mouse's pencil in the illustration. */
const PENCILS = ['#3b3835', '#e2a1bd', '#8db8dc', '#f3cc4b'];

/** The illustrator's paper: visitors can scribble all over it. */
@Component({
  selector: 'app-pocmarano-scene',
  imports: [ProjectIntro],
  template: `
    <canvas
      #paper
      aria-hidden="true"
      (pointerdown)="startStroke($event)"
      (pointermove)="extendStroke($event)"
      (pointerup)="endStroke()"
      (pointercancel)="endStroke()"
    ></canvas>
    <div class="container layout">
      <div #text>
        <app-project-intro [project]="project()" />
        <p class="hint">The page is paper. Go on, scribble on it.</p>
        <!-- Keeps its place while hidden: the title must not move away from the line drawn under it. -->
        <button
          type="button"
          [style.visibility]="strokes().length ? 'visible' : 'hidden'"
          (click)="clear()"
        >
          New sheet of paper
        </button>
      </div>
      <img
        src="/scenes/pocmarano-mouse.webp"
        width="530"
        height="550"
        alt="Illustration of a gray mouse drawing with a big yellow pencil"
      />
    </div>
  `,
  styleUrl: './pocmarano-scene.scss',
})
export class PocmaranoScene {
  readonly project = input.required<Project>();

  private readonly paper = viewChild.required<ElementRef<HTMLCanvasElement>>('paper');
  private readonly text = viewChild.required<ElementRef<HTMLElement>>('text');
  private readonly destroyRef = inject(DestroyRef);

  protected readonly strokes = signal<readonly Stroke[]>([]);
  private isDrawing = false;
  /** The line under the title, which shows what the paper is for. */
  private underline: Stroke = { color: PENCILS[1], points: [] };
  private underlineDrawn = 0;

  constructor() {
    afterNextRender(() => {
      const resizing = new ResizeObserver(() => this.fitPaper());
      resizing.observe(this.paper().nativeElement);
      this.destroyRef.onDestroy(() => resizing.disconnect());

      const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const extendUnderline = () => {
        const drawn = this.underlineDrawn;
        this.underlineDrawn = isStill ? Infinity : drawn + 2;
        this.drawUnderline(drawn);
        if (this.underlineDrawn < this.underline.points.length) {
          frame = requestAnimationFrame(extendUnderline);
        }
      };
      this.fitPaper();
      let frame = requestAnimationFrame(extendUnderline);
      this.destroyRef.onDestroy(() => cancelAnimationFrame(frame));
    });
  }

  protected startStroke(event: PointerEvent): void {
    if (event.button !== 0) {
      return;
    }
    this.paper().nativeElement.setPointerCapture(event.pointerId);
    this.isDrawing = true;
    this.strokes.update((strokes) => [
      ...strokes,
      { color: PENCILS[strokes.length % PENCILS.length], points: [this.toPaper(event)] },
    ]);
  }

  protected extendStroke(event: PointerEvent): void {
    const stroke = this.strokes().at(-1);
    const context = this.paper().nativeElement.getContext('2d');
    if (!this.isDrawing || !stroke || !context) {
      return;
    }
    // Safari before 18.2 has no coalesced events.
    const moves = 'getCoalescedEvents' in event ? event.getCoalescedEvents() : [];
    const added = moves.map((moved) => this.toPaper(moved));
    const extended = {
      ...stroke,
      points: [...stroke.points, ...(added.length ? added : [this.toPaper(event)])],
    };
    this.strokes.update((strokes) => [...strokes.slice(0, -1), extended]);
    drawStroke(context, extended, stroke.points.length);
  }

  protected endStroke(): void {
    this.isDrawing = false;
  }

  protected clear(): void {
    this.strokes.set([]);
    this.fitPaper();
  }

  private toPaper(event: PointerEvent): Point {
    const box = this.paper().nativeElement.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  /** Matches the canvas to its size on the page, which also empties it, and draws it again. */
  private fitPaper(): void {
    const canvas = this.paper().nativeElement;
    const context = canvas.getContext('2d');
    const title = this.text().nativeElement.querySelector('h1');
    if (!context || !title) {
      return;
    }
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = canvas.clientWidth * scale;
    canvas.height = canvas.clientHeight * scale;
    context.scale(scale, scale);

    const box = canvas.getBoundingClientRect();
    const titleBox = title.getBoundingClientRect();
    const start = { x: titleBox.left - box.left, y: titleBox.bottom - box.top + 12 };
    this.underline = { ...this.underline, points: loopyLine(start, titleBox.width) };
    this.drawUnderline(0);
    this.strokes().forEach((stroke) => drawStroke(context, stroke));
  }

  private drawUnderline(from: number): void {
    const context = this.paper().nativeElement.getContext('2d');
    const points = this.underline.points.slice(0, this.underlineDrawn);
    if (context && points.length) {
      drawStroke(context, { ...this.underline, points }, from);
    }
  }
}
