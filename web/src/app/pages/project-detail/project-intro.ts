import { Component, input } from '@angular/core';
import { Project } from '../../core/models';

/** A project's title, summary and links. A scene restyles it through the `--intro-*` properties. */
@Component({
  selector: 'app-project-intro',
  template: `
    <h1>{{ project().title }}</h1>
    <p class="lead">{{ project().summary }}</p>
    @if (project().links.length) {
      <ul class="links">
        @for (link of project().links; track link.url) {
          <li>
            <a [href]="link.url" target="_blank" rel="noopener noreferrer">
              {{ link.label }} <span aria-hidden="true">↗</span>
              <span class="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
        }
      </ul>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    // Clipped to the text, so that a scene can fill the title with a gradient.
    h1 {
      width: fit-content;
      margin: var(--intro-title-margin, 0);
      padding-bottom: 0.08em;
      font: var(--intro-title, 700 clamp(2rem, 6vw, 3.25rem) / 1.15 var(--font-sans));
      letter-spacing: var(--intro-title-spacing, -0.035em);
      text-transform: var(--intro-title-case, none);
      background: var(--intro-title-fill, linear-gradient(var(--fg), var(--fg)));
      background-clip: text;
      -webkit-background-clip: text;
      color: transparent;
    }

    .lead {
      max-width: 34rem;
      margin: var(--intro-lead-margin, 1.1rem 0 0);
      font-size: var(--intro-lead-size, 1.125rem);
      line-height: 1.6;
      color: var(--intro-lead, var(--muted));
    }

    .links {
      display: flex;
      flex-wrap: wrap;
      justify-content: var(--intro-align, start);
      gap: 0.75rem;
      margin: 1.75rem 0 0;
      padding: 0;
      list-style: none;
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 2.75rem;
      padding: 0.6rem 1.35rem;
      border: 1px solid var(--intro-link-border, var(--border-strong));
      border-radius: var(--intro-link-radius, 999px);
      background: var(--intro-link-fill, var(--card));
      font-size: var(--intro-link-size, 0.9375rem);
      font-weight: var(--intro-link-weight, 600);
      color: var(--intro-link, var(--fg));
      text-decoration: none;
      pointer-events: auto;
      transition: filter 0.15s ease;

      &:hover {
        filter: brightness(1.12);
      }

      &:focus-visible {
        outline-color: var(--scene-fg, var(--accent-text));
      }
    }

    li:first-child a {
      border-color: transparent;
      background: var(--intro-primary-fill, var(--accent));
      color: var(--intro-primary, var(--on-accent));
    }
  `,
})
export class ProjectIntro {
  readonly project = input.required<Project>();
}
