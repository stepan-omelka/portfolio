import { Component } from '@angular/core';

/** The Claude Code logo on its own, in its own colour. The path comes from Simple Icons. */
@Component({
  selector: 'app-claude-code-scene',
  template: `
    <svg viewBox="0 0 400 250" role="img" aria-label="The Claude Code logo">
      <path
        transform="translate(104 29) scale(8)"
        d="M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z"
      />
    </svg>
  `,
  styles: `
    svg {
      display: block;
      background: #fbe8e0;
    }

    path {
      fill: #d97757;
    }
  `,
})
export class ClaudeCodeScene {}
