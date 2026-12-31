import { ViewportScroller } from '@angular/common';
import { Component, computed, ElementRef, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PortfolioContent } from '../core/portfolio-content';
import { ThemeToggle } from './theme-toggle';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, ThemeToggle],
  host: { role: 'banner' },
  template: `
    <div class="container bar">
      <a
        class="brand"
        routerLink="/"
        routerLinkActive="here"
        [routerLinkActiveOptions]="{
          paths: 'exact',
          queryParams: 'ignored',
          matrixParams: 'ignored',
          fragment: 'ignored',
        }"
        [attr.aria-label]="name()"
      >
        <span class="brand-name">{{ name() }}</span>
      </a>
      <nav aria-label="Primary">
        <ul>
          <li><a routerLink="/" fragment="projects">Projects</a></li>
          <li><a routerLink="/" fragment="experience">Experience</a></li>
          <li><a routerLink="/" fragment="about">About</a></li>
          <li><a routerLink="/" fragment="contact">Contact</a></li>
        </ul>
      </nav>
      <app-theme-toggle />
    </div>
  `,
  styles: `
    :host {
      position: sticky;
      top: 0;
      z-index: 10;
      display: block;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
    }

    .bar {
      display: flex;
      align-items: center;
      gap: 1rem;
      height: var(--header-height);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.625rem;
      min-width: 0;
      min-height: 2.5rem;
      margin-right: auto;
      font-weight: 700;
      text-decoration: none;

      // The home page opens with the name itself.
      &.here {
        visibility: hidden;
      }
    }

    .brand-name {
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    // The name and the nav don't fit on a phone screen together.
    @media (max-width: 36rem) {
      .bar .brand {
        display: none;
      }

      .bar {
        justify-content: space-between;
        gap: 0.5rem;
      }
    }

    ul {
      display: flex;
      gap: clamp(0.625rem, 3.5vw, 1.75rem);
      margin: 0;
      padding: 0;
      list-style: none;
    }

    nav a {
      font-size: clamp(0.875rem, 4.2vw, 1.0625rem);
      color: var(--muted);
      text-decoration: none;
      transition: color 0.15s ease;

      &:hover {
        color: var(--accent-text);
      }
    }
  `,
})
export class SiteHeader {
  private readonly content = inject(PortfolioContent);
  protected readonly name = computed(() => this.content.profile()?.name ?? 'Portfolio');

  constructor() {
    // The header is sticky: offset router anchor scrolling so sections don't land underneath it.
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    inject(ViewportScroller).setOffset(() => [0, host.offsetHeight]);
  }
}
