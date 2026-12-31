import { Component } from '@angular/core';

/** Events flow into one store, and every screen takes its color from the store. */
@Component({
  selector: 'app-rxjs-scene',
  template: `
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="Events flow into one state, and three screens follow it"
    >
      <path
        class="line"
        d="M0 125H200M200 125C270 125 250 47 310 47M200 125H310M200 125C270 125 250 203 310 203"
      />
      <!-- Its own viewport cuts the events off inside the store. -->
      <svg width="198" height="250">
        <g class="events">
          @for (x of [105, 45, -15, -75]; track x) {
            <circle [class]="'c' + ($index % 3)" [attr.cx]="x" cy="125" r="17" />
          }
        </g>
      </svg>
      <g class="updates">
        <circle class="up" cx="200" cy="125" r="6" />
        <circle class="across" cx="200" cy="125" r="6" />
        <circle class="down" cx="200" cy="125" r="6" />
      </g>

      <g class="store">
        <path class="current" d="M144 82V168C144 178 168 186 198 186S252 178 252 168V82Z" />
        <ellipse class="current" cx="198" cy="82" rx="54" ry="18" />
        <ellipse class="lid" cx="198" cy="82" rx="54" ry="18" />
        <text x="198" y="146">state</text>
      </g>

      <g class="screens">
        <rect x="304" y="18" width="78" height="58" rx="7" />
        <rect x="304" y="96" width="78" height="58" rx="7" />
        <rect x="304" y="174" width="78" height="58" rx="7" />
        <path class="ghost" d="M316 34h30M316 48h22M316 112h54M316 190h20M316 203h20M316 216h20" />
        <g class="current late">
          <circle cx="362" cy="56" r="10" />
          <path d="M316 124h14v18h-14zM336 130h14v12h-14zM356 119h14v23h-14z" />
          <rect x="346" y="186" width="26" height="34" rx="4" />
        </g>
      </g>
    </svg>
  `,
  styles: `
    :host {
      --c0: #ff5ca8;
      --c1: #ffc62e;
      --c2: #3fd0e0;
    }

    svg {
      display: block;
      background: #2a1a52;
    }

    .line {
      fill: none;
      stroke: #7e69bd;
      stroke-width: 4;
    }

    .c0 {
      fill: var(--c0);
    }

    .c1 {
      fill: var(--c1);
    }

    .c2,
    .current {
      fill: var(--c2);
    }

    .updates {
      fill: #fff;
      opacity: 0;
    }

    .lid {
      fill: #fff;
      fill-opacity: 0.45;
    }

    .store text {
      fill: #1b1b22;
      font-size: 28px;
      font-weight: 800;
      text-anchor: middle;
    }

    .screens > rect {
      fill: #fff;
    }

    .ghost {
      fill: none;
      stroke: #c9c4d9;
      stroke-width: 6;
      stroke-linecap: round;
    }

    :host-context(.playing) {
      .events {
        animation: arrive 7.5s 3 linear;
      }

      .current {
        animation: manage 7.5s 3 step-end;
      }

      // The screens follow once the update has reached them.
      .late {
        animation-delay: 0.4s;
        animation-fill-mode: backwards;
      }

      // Three updates for every round of events.
      .updates {
        animation: send 2.5s 9 step-end;
      }

      .up {
        animation: up 2.5s 9 ease-in;
      }

      .across {
        animation: across 2.5s 9 ease-in;
      }

      .down {
        animation: down 2.5s 9 ease-in;
      }
    }

    // Three events further, where the colors repeat.
    @keyframes arrive {
      to {
        transform: translateX(180px);
      }
    }

    @keyframes manage {
      0% {
        fill: var(--c2);
      }
      33.33% {
        fill: var(--c0);
      }
      66.66% {
        fill: var(--c1);
      }
      100% {
        fill: var(--c2);
      }
    }

    @keyframes send {
      0% {
        opacity: 1;
      }
      16%,
      100% {
        opacity: 0;
      }
    }

    @keyframes up {
      8% {
        transform: translate(60px, -40px);
      }
      16%,
      100% {
        transform: translate(104px, -78px);
      }
    }

    @keyframes across {
      16%,
      100% {
        transform: translateX(104px);
      }
    }

    @keyframes down {
      8% {
        transform: translate(60px, 40px);
      }
      16%,
      100% {
        transform: translate(104px, 78px);
      }
    }
  `,
})
export class RxjsScene {}
