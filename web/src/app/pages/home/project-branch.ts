import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, STATUS_LABELS } from '../../core/models';
import { GraphLane } from './graph-lane';

/** A project as a branch of the graph: its milestones, the running app and its links. */
@Component({
  selector: 'app-project-branch',
  imports: [GraphLane, RouterLink],
  host: { '[attr.data-world]': 'project().slug' },
  templateUrl: './project-branch.html',
  styleUrl: './project-branch.scss',
})
export class ProjectBranch {
  readonly project = input.required<Project>();

  /** Being live is the rule, so only the exceptions say so. */
  protected readonly statusNote = computed(() => {
    const { status } = this.project();
    return status === 'live' ? null : STATUS_LABELS[status];
  });
}
