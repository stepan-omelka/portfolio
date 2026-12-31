import { Component, input } from '@angular/core';

/** What a project's card shows of the project itself. A project without a picture gets none. */
@Component({
  selector: 'app-project-art',
  host: { 'aria-hidden': 'true' },
  template: `
    @switch (slug()) {
      @case ('pocmarano') {
        <img class="mouse" src="/scenes/pocmarano-mouse.webp" width="530" height="550" alt="" />
      }
      @case ('modrusa') {
        <img class="note" src="/scenes/modrusa-logo.webp" width="700" height="845" alt="" />
      }
      @case ('dovolena') {
        <svg class="map" viewBox="0 0 480 230" fill="none" preserveAspectRatio="xMidYMid slice">
          <g class="contours">
            <path d="M-20 150C60 90 110 170 200 120S330 10 500 50" />
            <path d="M-20 185C80 130 130 205 230 155S370 50 500 90" />
            <path d="M-20 225C100 170 160 235 260 190S400 95 500 130" />
            <ellipse cx="350" cy="60" rx="80" ry="34" />
            <ellipse cx="350" cy="60" rx="44" ry="16" />
            <ellipse cx="105" cy="55" rx="62" ry="30" />
          </g>
          <path class="route" d="M80 70C95 125 160 85 200 110S280 145 315 115 365 80 400 95" />
          <circle cx="80" cy="70" r="9" />
          <circle cx="200" cy="110" r="9" />
          <circle cx="315" cy="115" r="9" />
          <circle class="here" cx="400" cy="95" r="11" />
        </svg>
      }
      @case ('tapwave') {
        <svg class="field" viewBox="0 0 360 210" fill="none">
          <g style="--color: #38e8ff">
            <circle class="ring" cx="85" cy="125" r="58" />
            <circle class="hit" cx="85" cy="125" r="32" />
            <text x="85" y="134">1</text>
          </g>
          <g style="--color: #a78bfa">
            <circle class="hit" cx="190" cy="65" r="32" />
            <text x="190" y="74">2</text>
          </g>
          <g style="--color: #ffb347">
            <circle class="hit" cx="285" cy="140" r="32" />
            <text x="285" y="149">3</text>
          </g>
        </svg>
      }
      @case ('agedate') {
        <img class="story" src="/scenes/agedate-story.webp" width="720" height="1280" alt="" />
      }
    }
  `,
  styleUrl: './project-art.scss',
})
export class ProjectArt {
  readonly slug = input.required<string>();
}
