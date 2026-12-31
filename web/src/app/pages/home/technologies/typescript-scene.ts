import { Component } from '@angular/core';

/** The app works and only the types complain, until a comment "for one day" tells them not to. */
@Component({
  selector: 'app-typescript-scene',
  template: `
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="A type error silenced with the comment '@ts-ignore, fix tomorrow' in 2023, next to the app, which works"
    >
      <rect class="editor" x="14" y="14" width="372" height="190" rx="12" />

      <g class="ages">
        <text x="30" y="46">today</text>
        <text x="30" y="46">last month</text>
        <text x="30" y="46">last year</text>
        <text x="30" y="46">6 Nov 2023</text>
      </g>
      <text class="code comment" x="30" y="76" textLength="308">
        // &#64;ts-ignore, fix tomorrow
      </text>
      <text class="code" x="30" y="108" textLength="240">total.innerText = 42;</text>
      <text class="code" x="30" y="140" textLength="137">show(total);</text>

      <g class="error">
        <path
          d="M30 117l5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5"
        />
        <rect x="22" y="126" width="222" height="60" rx="8" />
        <text x="34" y="151">Type 'number' is not</text>
        <text x="34" y="174">assignable to type 'string'.</text>
      </g>

      <g class="app">
        <rect class="window" x="258" y="122" width="126" height="116" rx="12" />
        <path class="bar" d="M258 144V134a12 12 0 0 1 12-12H372a12 12 0 0 1 12 12V144Z" />
        <rect class="outline" x="258" y="122" width="126" height="116" rx="12" />
        <text class="label" x="272" y="170">Total</text>
        <text class="total" x="272" y="218">42</text>
        <g class="works">
          <circle cx="354" cy="202" r="18" />
          <path d="M346 203l6 6 11-13" />
        </g>
      </g>
    </svg>
  `,
  styles: `
    svg {
      display: block;
      background: #bcd3fb;
    }

    .editor {
      fill: #1b1b22;
    }

    .code {
      fill: #fff;
      font-family: ui-monospace, Menlo, Consolas, monospace;
      font-size: 19px;
      font-weight: 600;
    }

    .comment {
      fill: #7fd6a4;
    }

    .ages text {
      fill: #ffd35c;
      font-size: 18px;
      font-weight: 700;

      &:not(:last-child) {
        opacity: 0;
      }
    }

    // Silenced in the still picture.
    .error {
      opacity: 0;

      path {
        fill: none;
        stroke: #ff5a5f;
        stroke-width: 3;
        stroke-linejoin: round;
      }

      rect {
        fill: #d3222a;
      }

      text {
        fill: #fff;
        font-size: 16px;
        font-weight: 700;
      }
    }

    .app text {
      fill: #1b1b22;
    }

    .window {
      fill: #fff;
    }

    .outline {
      fill: none;
      stroke: #1b1b22;
      stroke-width: 4;
    }

    .bar {
      fill: #5b3fd6;
    }

    .label {
      font-size: 17px;
    }

    .total {
      font-size: 44px;
      font-weight: 800;
    }

    .works {
      transform-box: fill-box;
      transform-origin: center;

      circle {
        fill: #1f8a54;
      }

      path {
        fill: none;
        stroke: #fff;
        stroke-width: 5;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
    }

    :host-context(.playing) {
      .comment {
        animation: type 10s 3 steps(27);
      }

      .error {
        animation: complain 10s 3;
      }

      .ages text {
        animation: today 10s 3 step-end;
      }

      .ages text:nth-child(2) {
        animation-name: last-month;
      }

      .ages text:nth-child(3) {
        animation-name: last-year;
      }

      .ages text:nth-child(4) {
        animation-name: long-ago;
      }

      // Works the whole time.
      .works {
        animation: beat 1s 30 ease-in-out;
      }
    }

    @keyframes type {
      0%,
      28% {
        clip-path: inset(0 100% 0 0);
      }
      48%,
      100% {
        clip-path: inset(0);
      }
    }

    @keyframes complain {
      0%,
      3% {
        opacity: 0;
      }
      6%,
      50% {
        opacity: 1;
      }
      53%,
      100% {
        opacity: 0;
      }
    }

    @keyframes today {
      0% {
        opacity: 0;
      }
      48% {
        opacity: 1;
      }
      58%,
      100% {
        opacity: 0;
      }
    }

    @keyframes last-month {
      0% {
        opacity: 0;
      }
      58% {
        opacity: 1;
      }
      65%,
      100% {
        opacity: 0;
      }
    }

    @keyframes last-year {
      0% {
        opacity: 0;
      }
      65% {
        opacity: 1;
      }
      72%,
      100% {
        opacity: 0;
      }
    }

    @keyframes long-ago {
      0% {
        opacity: 0;
      }
      72%,
      100% {
        opacity: 1;
      }
    }

    @keyframes beat {
      50% {
        transform: scale(1.12);
      }
    }
  `,
})
export class TypescriptScene {}
