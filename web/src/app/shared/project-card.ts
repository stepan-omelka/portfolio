import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, STATUS_LABELS } from '../core/models';
import { ProjectArt } from './project-art';

/** A project's plate, in its own colors, lettering and picture, over a caption in the site's. */
@Component({
  selector: 'app-project-card',
  imports: [ProjectArt, RouterLink],
  host: { '[attr.data-world]': 'project().slug' },
  template: `
    <article>
      <div class="plate">
        <app-project-art [slug]="project().slug" />
        <h3>
          <a [routerLink]="['/projects', project().slug]">{{ project().title }}</a>
        </h3>
      </div>
      <div class="caption">
        <p>{{ project().summary }}</p>
        @if (project().tags.length) {
          <ul class="tags-inline muted" aria-label="Tags">
            @for (tag of project().tags; track $index) {
              <li>{{ tag }}</li>
            }
          </ul>
        }
        @if (statusNote(); as note) {
          <p class="muted">{{ note }}</p>
        }
        <ul class="link-row">
          <li>
            <a [routerLink]="['/projects', project().slug]"
              >About the project<span class="visually-hidden">: {{ project().title }}</span></a
            >
          </li>
          @for (link of project().links; track link.url) {
            <li>
              <a [href]="link.url" target="_blank" rel="noopener noreferrer"
                >{{ link.label
                }}<span class="visually-hidden"
                  >: {{ project().title }} (opens in a new tab)</span
                ></a
              >
            </li>
          }
        </ul>
      </div>
    </article>
  `,
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();

  /** Being live is the rule, so only the exceptions say so. */
  protected readonly statusNote = computed(() => {
    const { status } = this.project();
    return status === 'live' ? null : STATUS_LABELS[status];
  });
}
