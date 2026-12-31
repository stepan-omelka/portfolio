import { Component } from '@angular/core';

/** One programmer directs three agents: approves one, stops one and picks an option for one. */
@Component({
  selector: 'app-claude-code-scene',
  template: `
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label="A programmer directs three Claude agents: approves the one that reads a skill, stops the one that is about to delete something through MCP, and picks an option for the third"
    >
      <path
        class="line"
        d="M150 200C230 200 190 72 270 72H350M150 200H350M150 200C230 200 190 328 270 328H350"
      />

      <g class="programmer">
        <path class="body" d="M36 290C36 236 58 214 96 214S156 236 156 290Z" />
        <path class="neck" d="M84 190h24v28a12 12 0 0 1-24 0Z" />
        <circle class="skin" cx="96" cy="164" r="36" />
        <path
          class="hair"
          d="M58 164C54 126 74 114 98 114S140 128 134 162C126 156 122 146 120 140C104 148 78 148 68 144C66 152 64 160 58 164Z"
        />
        <path class="face" d="M88 162v7M112 162v7M92 183q8 6 16 0" />
        <rect class="desk" x="16" y="290" width="160" height="12" rx="6" />
        <path class="laptop" d="M58 290L52 244a6 6 0 0 1 6-6H134a6 6 0 0 1 6 6L134 290Z" />
        <circle class="mark" cx="96" cy="264" r="6" />
      </g>

      <g class="request first"><circle cx="350" cy="72" r="8" /></g>
      <g class="request second"><circle cx="350" cy="200" r="8" /></g>
      <g class="request third"><circle cx="350" cy="328" r="8" /></g>

      @for (y of [72, 200, 328]; track y) {
        <g [attr.transform]="'translate(384 ' + y + ')'">
          <g class="agent">
            <path d="M-22 22v14M-8 22v14M8 22v14M22 22v14" />
            <rect x="-34" y="-30" width="68" height="54" rx="10" />
            <g class="eyes" [class.reading]="$first">
              <rect x="-16" y="-14" width="8" height="16" rx="3" />
              <rect x="10" y="-14" width="8" height="16" rx="3" />
            </g>
          </g>
        </g>
      }

      <g class="skill">
        <path class="paper" d="M456 18H586L614 46V126H456Z" />
        <path class="fold" d="M586 18V46H614Z" />
        <text x="470" y="50">SKILL.md</text>
        <path class="text" d="M472 70H596M472 88H580M472 106H590" />
        <path class="read" pathLength="1" d="M472 70H596" />
        <path class="read" pathLength="1" d="M472 88H580" />
        <path class="read" pathLength="1" d="M472 106H590" />
      </g>

      <g class="mcp">
        <path class="cable" d="M418 200H476" />
        <rect class="plug" x="424" y="183" width="56" height="34" rx="7" />
        <text class="label" x="452" y="207">MCP</text>
        <rect class="window" x="490" y="150" width="124" height="100" rx="9" />
        <path class="bar" d="M490 174V159a9 9 0 0 1 9-9H605a9 9 0 0 1 9 9V174Z" />
        <rect class="delete" x="506" y="190" width="92" height="42" rx="8" />
        <text class="label" x="552" y="218">Delete</text>
        <path class="cursor" d="M584 222v27l7-6 5 11 6-3-5-10h9Z" />
      </g>

      <g class="question">
        <rect class="option" x="456" y="284" width="158" height="38" rx="8" />
        <rect class="option" x="456" y="332" width="158" height="38" rx="8" />
        <rect class="picked" x="456" y="332" width="158" height="38" rx="8" />
        <text x="472" y="311">A</text>
        <text class="chosen" x="472" y="359">B</text>
        <path class="answer" d="M500 303H594" />
        <path class="answer chosen" d="M500 351H578" />
      </g>

      <g class="verdict first yes">
        <circle cx="276" cy="72" r="24" />
        <path d="M265 73l8 8 14-17" />
      </g>
      <g class="verdict second no">
        <circle cx="276" cy="200" r="24" />
        <path d="M267 191l18 18M285 191l-18 18" />
      </g>
      <g class="verdict third pick">
        <circle cx="276" cy="328" r="24" />
        <text x="276" y="338">B</text>
      </g>
    </svg>
  `,
  styles: `
    :host {
      --ink: #1b1b22;
      --yes: #1f8a54;
      --no: #d3222a;
      --pick: #5b3fd6;
    }

    svg {
      display: block;
    }

    path {
      fill: none;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    text {
      fill: var(--ink);
      font-size: 24px;
      font-weight: 800;
    }

    .line,
    .cable {
      stroke: var(--ink);
      stroke-width: 6;
    }

    .body {
      fill: var(--pick);
    }

    .neck {
      fill: #dba47c;
    }

    .skin {
      fill: #f0bf98;
    }

    .hair {
      fill: #3b2a21;
    }

    .face {
      stroke: var(--ink);
      stroke-width: 4;
    }

    .desk {
      fill: var(--ink);
    }

    .laptop {
      fill: #cfd3de;
    }

    .mark,
    .paper,
    .window,
    .option {
      fill: #fff;
    }

    .request {
      fill: #fff;
      stroke: var(--ink);
      stroke-width: 4;
      opacity: 0;
    }

    .agent {
      path {
        stroke: #c15f3c;
        stroke-width: 9;
        stroke-linecap: butt;
      }

      rect {
        fill: #d97757;
      }

      .eyes rect {
        fill: var(--ink);
      }
    }

    .fold {
      fill: #cfd3de;
    }

    .text,
    .answer {
      stroke: #c3c6d1;
      stroke-width: 7;
    }

    .read {
      stroke: #d97757;
      stroke-width: 7;
      stroke-dasharray: 1;
    }

    .plug {
      fill: var(--ink);
    }

    .label {
      fill: #fff;
      font-size: 21px;
      text-anchor: middle;
    }

    .bar {
      fill: #cfd3de;
    }

    .delete {
      fill: var(--no);
    }

    .cursor {
      fill: var(--ink);
      stroke: #fff;
      stroke-width: 3;
    }

    .picked {
      fill: var(--pick);
    }

    text.chosen {
      fill: #fff;
    }

    path.chosen {
      stroke: #fff;
    }

    .verdict {
      transform-box: fill-box;
      transform-origin: center;

      path {
        stroke: #fff;
        stroke-width: 6;
      }

      text {
        fill: #fff;
        font-size: 28px;
        text-anchor: middle;
      }
    }

    .yes circle {
      fill: var(--yes);
    }

    .no circle {
      fill: var(--no);
    }

    .pick circle {
      fill: var(--pick);
    }

    // The agents ask one after another; --turn is when it is an agent's turn.
    .second {
      --turn: 2.4s;
    }

    .third {
      --turn: 4.8s;
    }

    :host-context(.playing) {
      .request {
        animation: ask 10s var(--turn, 0s) 3 ease-in-out;
      }

      .verdict {
        animation: decide 10s 3;
      }

      .verdict.second {
        animation-name: decide-second;
      }

      .verdict.third {
        animation-name: decide-third;
      }

      .reading {
        animation: look 1s 30 steps(2, jump-none) alternate;
      }

      .read {
        animation: read 10s 3;
      }

      .read + .read {
        animation-name: read-second;
      }

      .read + .read + .read {
        animation-name: read-third;
      }

      .cursor {
        animation: reach 10s 3 ease-in-out;
      }

      .picked {
        animation: pick 10s 3 ease-in-out;
      }

      text.chosen {
        animation: choose-text 10s 3 step-end;
      }

      path.chosen {
        animation: choose-line 10s 3 step-end;
      }
    }

    @keyframes ask {
      0% {
        opacity: 1;
        transform: none;
      }
      9% {
        opacity: 1;
      }
      10%,
      100% {
        opacity: 0;
        transform: translateX(-74px);
      }
    }

    @keyframes decide {
      0%,
      10% {
        transform: scale(0);
      }
      13% {
        transform: scale(1.25);
      }
      16%,
      100% {
        transform: none;
      }
    }

    @keyframes decide-second {
      0%,
      34% {
        transform: scale(0);
      }
      37% {
        transform: scale(1.25);
      }
      40%,
      100% {
        transform: none;
      }
    }

    @keyframes decide-third {
      0%,
      58% {
        transform: scale(0);
      }
      61% {
        transform: scale(1.25);
      }
      64%,
      100% {
        transform: none;
      }
    }

    @keyframes look {
      to {
        transform: translateX(7px);
      }
    }

    @keyframes read {
      0%,
      16% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      17% {
        opacity: 1;
      }
      34%,
      100% {
        stroke-dashoffset: 0;
      }
    }

    @keyframes read-second {
      0%,
      34% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      35% {
        opacity: 1;
      }
      52%,
      100% {
        stroke-dashoffset: 0;
      }
    }

    @keyframes read-third {
      0%,
      52% {
        stroke-dashoffset: 1;
        opacity: 0;
      }
      53% {
        opacity: 1;
      }
      70%,
      100% {
        stroke-dashoffset: 0;
      }
    }

    // Goes for the button, and backs off when it is stopped.
    @keyframes reach {
      0%,
      10% {
        transform: none;
      }
      24%,
      35% {
        transform: translate(-22px, -12px);
      }
      42%,
      100% {
        transform: none;
      }
    }

    // Weighs A and B, then stays on B.
    @keyframes pick {
      0%,
      40% {
        opacity: 0;
        transform: translateY(-48px);
      }
      44%,
      50% {
        opacity: 1;
        transform: translateY(-48px);
      }
      58%,
      100% {
        opacity: 1;
        transform: none;
      }
    }

    @keyframes choose-text {
      0% {
        fill: var(--ink);
      }
      56%,
      100% {
        fill: #fff;
      }
    }

    @keyframes choose-line {
      0% {
        stroke: #c3c6d1;
      }
      56%,
      100% {
        stroke: #fff;
      }
    }
  `,
})
export class ClaudeCodeScene {}
