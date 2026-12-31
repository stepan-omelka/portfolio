import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';
import { Technology } from '../../../core/models';
import { AngularScene } from './angular-scene';
import { ClaudeCodeScene } from './claude-code-scene';
import { PythonScene } from './python-scene';
import { RxjsScene } from './rxjs-scene';
import { TypescriptScene } from './typescript-scene';

/**
 * A technology with its animated picture. A scene animates only inside `.playing`, a few rounds
 * each time the card scrolls into view, and rests as a still picture that makes sense on its own.
 */
@Component({
  selector: 'app-technology-card',
  imports: [AngularScene, ClaudeCodeScene, PythonScene, RxjsScene, TypescriptScene],
  host: { '[class.playing]': 'playing()', '[attr.data-scene]': 'technology().slug' },
  template: `
    <div class="scene">
      @switch (technology().slug) {
        @case ('python') {
          <app-python-scene />
        }
        @case ('typescript') {
          <app-typescript-scene />
        }
        @case ('angular') {
          <app-angular-scene />
        }
        @case ('rxjs') {
          <app-rxjs-scene />
        }
        @case ('claude-code') {
          <app-claude-code-scene />
        }
      }
    </div>
    <h3>{{ technology().name }}</h3>
    @if (technology().note; as note) {
      <p>{{ note }}</p>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .scene {
      overflow: hidden;
      border-radius: var(--radius);
    }

    // The widest card: its color fills the row, the drawing keeps a readable size.
    :host([data-scene='claude-code']) .scene {
      background: #ffe08a;

      > * {
        display: block;
        max-width: 42rem;
        margin-inline: auto;
      }
    }

    h3 {
      margin-top: 0.875rem;
      font-size: 1.5rem;
    }

    p {
      margin-top: 0.125rem;
    }
  `,
})
export class TechnologyCard {
  readonly technology = input.required<Technology>();
  protected readonly playing = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => this.playing.set(entry.isIntersecting),
        { threshold: 0.5 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
