import { Component } from '@angular/core';

/** My instructions to the agents, shortened from the messages they got. */
const BRIEF = [
  {
    step: 'Plan',
    text: 'Write a plan before you build. Let a second agent criticize it and talk until you both agree.',
  },
  {
    step: 'Design',
    text: "Prepare clearly different styles and I'll pick one. Tell the story in pictures, not in paragraphs.",
  },
  {
    step: 'Review',
    text: 'One agent clicks through the site, another reviews the code. Fix it and repeat until all are content.',
  },
];

/** File names in `web/public/designs/`, in the order the agents made them. */
const NOT_PICKED = [
  'side-panel',
  'colour-bands',
  'sketchbook',
  'rhythm-game',
  'screen-and-code',
  'one-cable',
];

/** My brief above the seven designs that it got for this page; the picked one is the largest. */
@Component({
  selector: 'app-claude-code-scene',
  template: `
    <div class="sheet">
      <ol>
        @for (item of brief; track item.step) {
          <li [style.--index]="$index">
            <strong>{{ item.step }}</strong>
            {{ item.text }}
          </li>
        }
      </ol>
      <div
        class="designs"
        role="img"
        aria-label="Seven very different designs of this page, from a sketchbook to a rhythm game. The picked one, a Git graph, is the largest."
      >
        @for (design of notPicked; track design) {
          <img
            [style.--index]="$index"
            [src]="'/designs/' + design + '.webp'"
            width="420"
            height="560"
            alt=""
            loading="lazy"
          />
        }
        <div class="picked">
          <img src="/designs/git-graph.webp" width="630" height="840" alt="" loading="lazy" />
          <svg viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="24" />
            <path d="M14 25l7 7 14-16" />
          </svg>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
      background: #d97757;
      color: #161616;
    }

    .sheet {
      display: grid;
      gap: 1.5rem;
      padding: 1rem;
    }

    ol {
      display: grid;
      gap: 1rem;
      margin: 0;
      padding: 0;
      font-size: 1.0625rem;
      line-height: 1.35;
      list-style: none;
    }

    strong {
      display: block;
      font-size: 1.375rem;
      line-height: 1.3;
    }

    .designs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
    }

    img {
      display: block;
      width: 100%;
      height: 100%;
      aspect-ratio: 4 / 5;
      object-fit: cover;
      object-position: top;
      border-radius: 0.375rem;
    }

    .picked {
      position: relative;
      grid-column: 1 / -1;
      // Room for the outline.
      margin: 0.375rem;

      img {
        border-radius: 0.625rem;
        outline: 0.375rem solid #161616;
      }
    }

    svg {
      position: absolute;
      top: -0.875rem;
      right: -0.625rem;
      width: 3rem;
      fill: #161616;
    }

    path {
      fill: none;
      stroke: #fff;
      stroke-width: 5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @container (min-width: 40rem) {
      .sheet {
        gap: 2.25rem;
        padding: 2.25rem;
      }

      ol {
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
      }

      .designs {
        grid-template-columns: repeat(3, 1fr) 2.06fr;
        gap: 0.75rem;
      }

      .picked {
        grid-area: 1 / 4 / span 2;
        margin-left: 1rem;
      }

      .picked img {
        position: absolute;
        inset: 0;
        aspect-ratio: auto;
      }
    }

    // The brief appears, the designs come in one by one, and one of them gets picked.
    :host-context(.playing) {
      li {
        animation: appear 0.5s calc(var(--index) * 0.5s) backwards;
      }

      .designs > img {
        animation: deal 0.5s calc(1.6s + var(--index) * 0.35s) backwards ease-out;
      }

      .picked {
        animation: deal 0.5s 3.7s backwards ease-out;
      }

      svg {
        animation: pick 0.4s 4.7s backwards ease-out;
      }
    }

    @keyframes appear {
      from {
        opacity: 0;
      }
    }

    @keyframes deal {
      from {
        opacity: 0;
        transform: translateY(2rem) rotate(4deg);
      }
    }

    @keyframes pick {
      from {
        opacity: 0;
        transform: scale(2.2);
      }
    }
  `,
})
export class ClaudeCodeScene {
  protected readonly brief = BRIEF;
  protected readonly notPicked = NOT_PICKED;
}
