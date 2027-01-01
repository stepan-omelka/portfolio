import { Component, input } from '@angular/core';
import { Project } from '../../../core/models';
import { ProjectIntro } from '../project-intro';

/** The app's white card on its pink page, with a story image that the app drew. */
@Component({
  selector: 'app-agedate-scene',
  imports: [ProjectIntro],
  template: `
    <div class="container">
      <div class="card">
        <app-project-intro [project]="project()" />
        <img
          src="/scenes/agedate-story.webp"
          width="720"
          height="1280"
          alt="Story image from Agedate: the verdict on 34 and 20, the group chat knows"
        />
      </div>
    </div>
  `,
  styleUrl: './agedate-scene.scss',
})
export class AgedateScene {
  readonly project = input.required<Project>();
}
