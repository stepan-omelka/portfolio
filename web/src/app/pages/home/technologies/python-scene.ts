import { Component } from '@angular/core';
import { MEADOW, RULE } from './meadow';

/** A meadow that grows from one rule, like the one in my KSI task about L-systems. */
@Component({
  selector: 'app-python-scene',
  template: `
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="A meadow in bloom that grew from one line of Python"
    >
      <path class="hill far" d="M0 196C90 168 190 176 270 190S370 196 400 182V250H0Z" />
      <path class="hill" d="M0 222Q200 202 400 222V250H0Z" />
      @for (plant of meadow; track plant.x) {
        <g [attr.transform]="'translate(' + plant.x + ' ' + plant.y + ')'">
          <g class="plant">
            @for (branches of plant.generations; track $index) {
              <path class="generation" [style.--generation]="$index" [attr.d]="branches" />
            }
            <path class="flowers" [attr.d]="plant.flowers" [attr.stroke]="plant.flowerColor" />
          </g>
        </g>
      }
      <text x="20" y="36">rule = {{ '{' }}"A": "{{ rule }}"{{ '}' }}</text>
    </svg>
  `,
  styles: `
    svg {
      display: block;
      background: #cfe9f3;
    }

    .hill {
      fill: #7dbb6a;
    }

    .far {
      fill: #a9d59b;
    }

    text {
      fill: #15333d;
      font:
        700 17px ui-monospace,
        Menlo,
        Consolas,
        monospace;
    }

    .generation,
    .flowers {
      fill: none;
      stroke-linecap: round;
    }

    .generation {
      stroke: #2c6b3f;
      stroke-width: calc(2.6px - var(--generation) * 0.45px);
    }

    .flowers {
      stroke-width: 4.5px;
    }

    // Every rewrite adds a generation, and the last one blooms.
    :host-context(.playing) {
      .plant {
        animation: rise 7s 3 ease-out;
      }

      .generation {
        animation: sprout 7s calc(var(--generation) * 0.7s) 3 backwards;
      }

      .flowers {
        animation: bloom 7s 3;
      }
    }

    @keyframes rise {
      0% {
        transform: scale(0.35);
      }
      55%,
      100% {
        transform: none;
      }
    }

    @keyframes sprout {
      0% {
        opacity: 0;
      }
      8%,
      100% {
        opacity: 1;
      }
    }

    @keyframes bloom {
      0%,
      50% {
        stroke-width: 0;
        opacity: 0;
      }
      51% {
        opacity: 1;
      }
      62%,
      100% {
        stroke-width: 4.5px;
      }
    }
  `,
})
export class PythonScene {
  protected readonly meadow = MEADOW;
  protected readonly rule = RULE;
}
