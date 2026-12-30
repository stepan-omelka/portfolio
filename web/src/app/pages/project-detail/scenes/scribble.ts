export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface Stroke {
  readonly color: string;
  readonly points: readonly Point[];
}

/** Draws the stroke from its point number `from` on, as two slightly offset pencil lines. */
export function drawStroke(context: CanvasRenderingContext2D, stroke: Stroke, from = 1): void {
  const layers = [
    { width: 2.6, alpha: 0.75, offset: 0 },
    { width: 1.2, alpha: 0.5, offset: 1.1 },
  ];
  context.strokeStyle = stroke.color;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  for (const { width, alpha, offset } of layers) {
    context.lineWidth = width;
    context.globalAlpha = alpha;
    context.beginPath();
    stroke.points.slice(Math.max(0, from - 1)).forEach(({ x, y }, index) => {
      if (index === 0) {
        context.moveTo(x + offset, y + offset);
      }
      context.lineTo(x + offset, y + offset);
    });
    context.stroke();
  }
  context.globalAlpha = 1;
}

/** A loopy pencil line that starts at `start` and runs `length` pixels to the right. */
export function loopyLine(start: Point, length: number): Point[] {
  const steps = 140;
  return Array.from({ length: steps + 1 }, (_, step) => {
    const progress = step / steps;
    const angle = progress * Math.PI * 9;
    const height = 9 * (0.35 + Math.sin(progress * Math.PI));
    return {
      x: start.x + progress * length + Math.sin(angle) * length * 0.075,
      y: start.y + Math.cos(angle) * height + Math.sin(progress * 5) * 4,
    };
  });
}
