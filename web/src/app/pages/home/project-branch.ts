import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, STATUS_LABELS } from '../../core/models';
import { GraphLane } from './graph-lane';

/** How many commits of one day fit side by side before the next line starts. */
const DOTS_PER_LINE = 9;

/** Where the first and the last day lie on the straight part of the branch, in percent. */
const NEWEST = 16;
const OLDEST = 84;

/** A project as a branch of the graph: a dot for every commit, the running app and its links. */
@Component({
  selector: 'app-project-branch',
  imports: [GraphLane, RouterLink],
  host: { '[attr.data-world]': 'project().slug' },
  templateUrl: './project-branch.html',
  styleUrl: './project-branch.scss',
})
export class ProjectBranch {
  readonly project = input.required<Project>();

  protected readonly dots = computed(() => {
    const days = [...this.project().commits].reverse();
    const step = days.length > 1 ? (OLDEST - NEWEST) / (days.length - 1) : 0;
    return days.flatMap(({ date, count }, day) =>
      Array.from({ length: count }, (_, i) => ({
        id: `${date}/${i}`,
        top: `${NEWEST + step * day}%`,
        column: i % DOTS_PER_LINE,
        line: Math.floor(i / DOTS_PER_LINE),
      })),
    );
  });

  /** Being live is the rule, so only the exceptions say so. */
  protected readonly statusNote = computed(() => {
    const { status } = this.project();
    return status === 'live' ? null : STATUS_LABELS[status];
  });
}
