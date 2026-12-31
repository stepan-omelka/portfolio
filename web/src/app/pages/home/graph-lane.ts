import { Component, input } from '@angular/core';

/**
 * `top` and `last` start and end the main line, `plain` is the line without a node; a `branch` leaves
 * it and comes back.
 */
export type Lane = 'top' | 'main' | 'plain' | 'last' | 'branch' | 'long-branch';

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
      @switch (lane()) {
        @case ('branch') {
          <path class="branch" d="M12.8 100C12.8 92 47.2 96 47.2 86V14C47.2 4 12.8 8 12.8 0" />
        }
        @case ('long-branch') {
          <path class="branch" d="M12.8 100C12.8 97 47.2 98 47.2 95V5C47.2 2 12.8 3 12.8 0" />
        }
      }
    </svg>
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
