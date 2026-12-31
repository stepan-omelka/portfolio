import { Component } from '@angular/core';

/** The last one is the first n for which the SHA-256 of "ksi" + n starts with three zeros. */
const TRIES = [
  { input: 'ksi0', digest: '0c6b8135' },
  { input: 'ksi1', digest: 'c175ad37' },
  { input: 'ksi2', digest: '8417a9b9' },
  { input: 'ksi498', digest: '54d1b132' },
  { input: 'ksi499', digest: '000b196c' },
];

/** A blackboard with a maths problem and a hashing puzzle, like the tasks in KSI. */
@Component({
  selector: 'app-python-scene',
  template: `
    <svg viewBox="0 0 400 250" role="img" aria-label="A blackboard with two solved school problems">
      <g class="triangle">
        <path pathLength="1" d="M66 98V140H122Z" />
        <path pathLength="1" d="M66 98H24V140H66" />
        <path pathLength="1" d="M66 140V196H122V140" />
        <path pathLength="1" d="M66 98L108 42L164 84L122 140" />
      </g>
      <g class="areas">
        <text x="45" y="126">9</text>
        <text x="94" y="175">16</text>
        <text x="115" y="98">25</text>
      </g>
      <text class="sum" x="24" y="227">9 + 16 = 25</text>

      <text class="task" x="196" y="62">find 000…</text>
      @for (attempt of tries; track attempt.input) {
        <g class="attempt" [class.solved]="$last" [style.--index]="$index">
          <text x="196" y="112">sha256(</text>
          <text x="196" y="140">&nbsp;&nbsp;"{{ attempt.input }}")</text>
          <text class="digest" x="196" y="184">{{ attempt.digest }}</text>
        </g>
      }
      <path class="tick" pathLength="1" d="M322 176l12 13 24-31" />
    </svg>
  `,
  styles: `
    svg {
      display: block;
      background: #1d4a3c;
    }

    path {
      fill: none;
      stroke: #fff;
      stroke-width: 3.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .triangle path,
    .tick {
      stroke-dasharray: 1;
    }

    .triangle path:first-child {
      stroke: #ffd35c;
    }

    text {
      fill: #fff;
      font-size: 20px;
      font-weight: 700;
    }

    .areas text {
      text-anchor: middle;
    }

    .task {
      fill: #a9d3c3;
    }

    .attempt text {
      font-family: ui-monospace, Menlo, Consolas, monospace;
      font-weight: 400;
    }

    .attempt .digest {
      fill: #ff9d8a;
      font-size: 24px;
      font-weight: 700;
    }

    .solved .digest {
      fill: #ffd35c;
    }

    .attempt:not(.solved) {
      opacity: 0;
    }

    .tick {
      stroke: #ffd35c;
      stroke-width: 6;
    }

    :host-context(.playing) {
      .triangle path {
        animation: draw-first 7s 3;
      }

      .triangle path + path {
        animation-name: draw-second;
      }

      .areas,
      .sum {
        animation: write 7s 3;
      }

      // Every attempt shows for a tenth of the time; the solved one stays.
      .attempt:not(.solved) {
        animation: attempt 7s calc(var(--index) * 0.7s) 3 step-end;
      }

      .solved {
        animation: solve 7s 3 step-end;
      }

      .tick {
        animation: tick 7s 3;
      }
    }

    @keyframes draw-first {
      0% {
        stroke-dashoffset: 1;
      }
      14%,
      100% {
        stroke-dashoffset: 0;
      }
    }

    @keyframes draw-second {
      0%,
      12% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      13% {
        opacity: 1;
      }
      32%,
      100% {
        stroke-dashoffset: 0;
      }
    }

    @keyframes write {
      0%,
      32% {
        opacity: 0;
      }
      38%,
      100% {
        opacity: 1;
      }
    }

    @keyframes attempt {
      0% {
        opacity: 1;
      }
      10%,
      100% {
        opacity: 0;
      }
    }

    @keyframes solve {
      0% {
        opacity: 0;
      }
      40%,
      100% {
        opacity: 1;
      }
    }

    @keyframes tick {
      0%,
      44% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      45% {
        opacity: 1;
      }
      52%,
      100% {
        stroke-dashoffset: 0;
      }
    }
  `,
})
export class PythonScene {
  protected readonly tries = TRIES;
}
