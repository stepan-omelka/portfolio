import { Component, input, signal } from '@angular/core';
import { Project } from '../../../core/models';
import { ProjectIntro } from '../project-intro';

interface Stop {
  /** Position on the map, in percent of its width and height. */
  readonly x: number;
  readonly y: number;
  /** The side of the dot that the route leaves free. */
  readonly side: 'right' | 'left' | 'above' | 'below';
  readonly name: string;
  readonly text: string;
}

/** The dots sit on the route drawn in the template: moving one means redrawing the path. */
const STOPS: readonly Stop[] = [
  {
    x: 14,
    y: 9,
    side: 'right',
    name: 'Route',
    text: 'Paste a mapy.com link and its points become places you can add notes to.',
  },
  {
    x: 30,
    y: 33,
    side: 'left',
    name: 'Stages',
    text: 'One for each day, with the distance, the climb and where you sleep.',
  },
  {
    x: 62,
    y: 22,
    side: 'above',
    name: 'Bookings',
    text: 'Where, from when to when, the price and the reservation code.',
  },
  {
    x: 78,
    y: 43,
    side: 'right',
    name: 'Budget',
    text: 'Who paid, for whom, and who owes whom at the end.',
  },
  {
    x: 46,
    y: 55,
    side: 'above',
    name: 'Packing',
    text: 'Whose thing it is, how many and what it weighs.',
  },
  {
    x: 14,
    y: 74,
    side: 'below',
    name: 'Claude',
    text: 'Reads the trip and adds bookings, places or expenses straight from a chat.',
  },
];

/** A trip's route on a map, where each stop shows one part of the app. */
@Component({
  selector: 'app-dovolena-scene',
  imports: [ProjectIntro],
  template: `
    <div class="container layout">
      <div>
        <app-project-intro [project]="project()" />
        <p class="hint">Follow the route to see what a trip can hold.</p>
      </div>
      <div class="trip">
        <div class="map">
          <svg viewBox="0 0 600 500" fill="none" aria-hidden="true">
            <mask
              id="route-drawn"
              maskUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width="640"
              height="540"
            >
              <path class="reveal" pathLength="1" [attr.d]="route" />
            </mask>
            <g class="contours">
              <path d="M-40 260C60 190 90 260 190 220S330 20 640 60" />
              <path d="M-40 300C80 240 110 310 220 265S400 60 640 120" />
              <path d="M-40 480C120 430 200 480 300 400S480 330 640 320" />
              <path d="M-40 440C100 390 190 420 280 350S470 290 640 270" />
              <ellipse cx="420" cy="165" rx="105" ry="52" />
              <ellipse cx="420" cy="165" rx="62" ry="28" />
              <ellipse cx="180" cy="110" rx="70" ry="36" />
            </g>
            <path class="route" mask="url(#route-drawn)" [attr.d]="route" />
          </svg>
          @for (stop of stops; track stop.name) {
            <button
              type="button"
              [class]="stop.side"
              [style.left.%]="stop.x"
              [style.top.%]="stop.y"
              [attr.aria-pressed]="stop === selected()"
              (click)="selected.set(stop)"
            >
              <span>{{ stop.name }}</span>
            </button>
          }
        </div>
        <div class="card" aria-live="polite">
          <h2>{{ selected().name }}</h2>
          <p>{{ selected().text }}</p>
        </div>
      </div>
    </div>
  `,
  styleUrl: './dovolena-scene.scss',
})
export class DovolenaScene {
  readonly project = input.required<Project>();

  protected readonly stops = STOPS;
  protected readonly route =
    'M84 45C100 110 130 130 180 165S300 90 372 110 500 150 468 215 340 230 276 275 190 330 84 370';
  protected readonly selected = signal(STOPS[0]);
}
