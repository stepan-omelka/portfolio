import { Component, input } from '@angular/core';
import { Project } from '../../../core/models';
import { ProjectIntro } from '../project-intro';

/** The band's business card: its lettering over the logo, next to a photo of the band. */
@Component({
  selector: 'app-modrusa-scene',
  imports: [ProjectIntro],
  template: `
    <div class="card">
      <img class="logo" src="/scenes/modrusa-logo.webp" width="700" height="845" alt="" />
      <app-project-intro [project]="project()" />
    </div>
    <img
      class="band"
      src="/scenes/modrusa-band.webp"
      width="1600"
      height="1200"
      alt="The band in folk costumes on a green field, with a double bass and a cimbalom"
    />
  `,
  styleUrl: './modrusa-scene.scss',
})
export class ModrusaScene {
  readonly project = input.required<Project>();
}
