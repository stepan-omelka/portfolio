import { Component, input } from '@angular/core';

/**
 * `top` and `last` start and end the main line, `plain` is the line without a node; a `branch` leaves
 * it and comes back, an `open-branch` only leaves.
 */
export type Lane = 'top' | 'main' | 'plain' | 'last' | 'branch' | 'open-branch';

/** The lines of a Git graph next to one row of the home page, in the row's `--branch` color. */
@Component({
  selector: 'app-graph-lane',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
      @switch (lane()) {
        @case ('top') {
          <path class="main" d="M12.8 24V100" />
        }
        @case ('last') {
          <path class="main" d="M12.8 0V50" />
        }
        @default {
          <path class="main" d="M12.8 0V100" />
        }
      }
    </svg>
    @if (lane() === 'branch' || lane() === 'open-branch') {
      @if (lane() === 'branch') {
        <svg class="bend" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path class="branch" d="M47.2 100C47.2 29 12.8 57 12.8 0" />
        </svg>
      }
      <span class="straight" [class.open]="lane() === 'open-branch'"></span>
      <svg class="bend end" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path class="branch" d="M12.8 100C12.8 43 47.2 71 47.2 0" />
      </svg>
    }
    @switch (lane()) {
      @case ('top') {
        <span class="node head"></span>
      }
      @case ('main') {
        <span class="node"></span>
      }
      @case ('last') {
        <span class="node"></span>
      }
    }
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0 auto 0 0;
      width: var(--graph-width);
    }

    svg {
      display: block;
      width: 100%;
      // Overlaps the next row, or a hairline shows between the two at fractional heights.
      height: calc(100% + 1px);
      overflow: visible;
      fill: none;
      stroke-width: 8;
    }

    path {
      vector-effect: non-scaling-stroke;
    }

    .main {
      stroke: var(--fg);
    }

    .branch {
      stroke: var(--branch);
    }

    .bend {
      position: absolute;
      top: 0;
      height: var(--graph-bend);

      &.end {
        top: auto;
        bottom: -1px;
      }
    }

    .straight {
      position: absolute;
      // Overlaps the bends, for the same reason.
      inset-block: calc(var(--graph-bend) - 1px);
      left: 47.2%;
      width: 8px;
      background: var(--branch);
      transform: translateX(-50%);

      &.open {
        top: 0;
        mask-image: linear-gradient(transparent, #000 var(--graph-bend));
      }
    }

    .node {
      position: absolute;
      top: 50%;
      left: 12.8%;
      width: 2.125rem;
      height: 2.125rem;
      border: 0.5rem solid var(--fg);
      border-radius: 50%;
      background: var(--bg);
      transform: translate(-50%, -50%);

      &.head {
        top: 24%;
        background: #ffc62e;
      }

      @media (max-width: 53.75rem) {
        // Clear of the edge of the screen, where the main line is.
        width: 1.625rem;
        height: 1.625rem;
        border-width: 0.375rem;
      }
    }
  `,
})
export class GraphLane {
  readonly lane = input.required<Lane>();
}
