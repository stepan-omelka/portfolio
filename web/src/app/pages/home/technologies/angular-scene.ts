import { Component } from '@angular/core';

/** The years at FlowUp in the middle of the things Angular code is made of. */
@Component({
  selector: 'app-angular-scene',
  template: `
    <svg viewBox="0 0 400 250" role="img" aria-label="2023 to 2026 at FlowUp">
      <path
        class="wires"
        d="M200 125L62 46M200 125L200 38M200 125L334 50M200 125L52 128M200 125L350 128M200 125L74 208M200 125L208 214M200 125L332 204"
      />
      <rect class="years" x="104" y="78" width="192" height="94" rx="14" />
      <text class="year" x="200" y="124">2023-2026</text>
      <text class="place" x="200" y="152">at FlowUp</text>

      <g class="part violet">
        <rect x="22" y="30" width="80" height="32" rx="8" />
        <text class="before" x="62" y="52">*ngIf</text>
        <text class="after" x="62" y="52">&#64;if</text>
      </g>
      <g class="part">
        <rect x="146" y="20" width="108" height="32" rx="8" />
        <text x="200" y="42">signal()</text>
      </g>
      <g class="part violet">
        <rect x="298" y="34" width="72" height="32" rx="8" />
        <text x="334" y="56">&#64;for</text>
      </g>
      <g class="part">
        <rect x="18" y="112" width="70" height="32" rx="8" />
        <text x="53" y="134">{{ '{{ }}' }}</text>
      </g>
      <g class="part">
        <rect x="312" y="112" width="70" height="32" rx="8" />
        <text x="347" y="134">pipe</text>
      </g>
      <g class="part">
        <rect x="26" y="192" width="98" height="32" rx="8" />
        <text x="75" y="214">(click)</text>
      </g>
      <g class="part violet">
        <rect x="150" y="198" width="108" height="32" rx="8" />
        <text x="204" y="220">inject()</text>
      </g>
      <g class="part">
        <rect x="284" y="188" width="96" height="32" rx="8" />
        <text x="332" y="210">[input]</text>
      </g>
    </svg>
  `,
  styles: `
    svg {
      display: block;
      background: #fcdcea;
    }

    .wires {
      fill: none;
      stroke: #d6246e;
      stroke-width: 3;
      stroke-linecap: round;
      stroke-dasharray: 1 9;
    }

    text {
      text-anchor: middle;
    }

    .years {
      fill: #fff;
    }

    .year {
      fill: #1b1b22;
      font-size: 31px;
      font-weight: 800;
      letter-spacing: -0.03em;
    }

    .place {
      fill: #1b1b22;
      font-size: 20px;
    }

    .part {
      rect {
        fill: #c91c63;
      }

      text {
        fill: #fff;
        font-family: ui-monospace, Menlo, Consolas, monospace;
        font-size: 19px;
        font-weight: 600;
      }
    }

    .violet rect {
      fill: #7132d1;
    }

    .before {
      opacity: 0;
    }

    :host-context(.playing) {
      .wires {
        animation: flow 1.2s 15 linear;
      }

      .part {
        animation: bob 3s 6 ease-in-out;
      }

      .part:nth-of-type(even) {
        animation-delay: -1.5s;
      }

      .part:nth-of-type(3n) {
        animation-delay: -0.8s;
      }

      .before {
        animation: before 6s 3 step-end;
      }

      .after {
        animation: after 6s 3 step-end;
      }
    }

    @keyframes flow {
      to {
        stroke-dashoffset: 20;
      }
    }

    @keyframes bob {
      50% {
        transform: translateY(-6px);
      }
    }

    // Angular replaced the directive with the block in 2023.
    @keyframes before {
      0% {
        opacity: 1;
      }
      40%,
      100% {
        opacity: 0;
      }
    }

    @keyframes after {
      0% {
        opacity: 0;
      }
      40%,
      100% {
        opacity: 1;
      }
    }
  `,
})
export class AngularScene {}
