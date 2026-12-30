import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, STATUS_LABELS } from '../core/models';
import { ProjectArt } from './project-art';

/** A project as a poster in the project's own colors, lettering and pictures. */
@Component({
  selector: 'app-project-card',
  imports: [ProjectArt, RouterLink],
  host: { '[attr.data-world]': 'project().slug' },
  template: `
    <article class="card">
      <app-project-art [slug]="project().slug" />
      <div class="text">
        <h3>
          <a [routerLink]="['/projects', project().slug]">{{ project().title }}</a>
        </h3>
        <p>{{ project().summary }}</p>
        @if (project().tags.length) {
          <ul class="tags-inline" aria-label="Tags">
            @for (tag of project().tags; track $index) {
              <li>{{ tag }}</li>
            }
          </ul>
        }
        @if (statusNote(); as note) {
          <p class="status">{{ note }}</p>
        }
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
