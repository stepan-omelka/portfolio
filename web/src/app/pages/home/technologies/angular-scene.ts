import { Component } from '@angular/core';

/** Angular's own logo, as `ng new` ships it, above the years at FlowUp. Never recolor or animate it. */
@Component({
  selector: 'app-angular-scene',
  template: `
    <svg viewBox="0 0 400 250" role="img" aria-label="The Angular logo, 2023 to 2026 at FlowUp">
      <image href="/logos/angular.svg" x="42" y="44" width="316" height="77" />
      <text class="year" x="52" y="184">2023</text>
      <path pathLength="1" d="M144 173H256" />
      <text class="year end" x="348" y="184">2026</text>
      <text class="place" x="200" y="218">at FlowUp</text>
    </svg>
  `,
  styles: `
    svg {
      display: block;
      background: #f1eafe;
    }

    text {
      fill: #1b1b22;
    }

    .year {
      font-size: 34px;
      font-weight: 800;
      letter-spacing: -0.03em;
    }

    .end {
      text-anchor: end;
    }

    .place {
      font-size: 22px;
      text-anchor: middle;
    }

    path {
      stroke: #1b1b22;
      stroke-width: 6;
      stroke-linecap: round;
      stroke-dasharray: 1;
    }

    :host-context(.playing) {
      path {
        animation: pass 6s 3 ease-in-out;
      }

      .end {
        animation: arrive 6s 3;
      }
    }

    @keyframes pass {
      0%,
      5% {
        opacity: 0;
        stroke-dashoffset: 1;
      }
      6% {
        opacity: 1;
      }
      45%,
      100% {
        stroke-dashoffset: 0;
      }
    }

    @keyframes arrive {
      0%,
      42% {
        opacity: 0;
      }
      50%,
      100% {
        opacity: 1;
      }
    }
  `,
})
export class AngularScene {}
