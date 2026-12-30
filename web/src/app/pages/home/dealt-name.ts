import { Component, computed, input, linkedSignal } from '@angular/core';

/** Each is one project's lettering, styled in dealt-name.scss. */
const HANDS = ['pocmarano', 'modrusa', 'dovolena', 'tapwave', 'agedate'] as const;
type Hand = (typeof HANDS)[number];

interface Letter {
  readonly text: string;
  readonly hand: Hand;
}

function dealHand(...taken: (Hand | undefined)[]): Hand {
  const free = HANDS.filter((hand) => !taken.includes(hand));
  return free[Math.floor(Math.random() * free.length)];
}

/** Deals every letter a project's lettering, never the same one to two neighbors. */
function deal(name: string): readonly Letter[] {
  return [...name].reduce<readonly Letter[]>(
    (letters, text) => [...letters, { text, hand: dealHand(letters.at(-1)?.hand) }],
    [],
  );
}

/** A name lettered by the projects, differently on every visit. Touching a letter deals it anew. */
@Component({
  selector: 'app-dealt-name',
  template: `
    <span class="visually-hidden">{{ name() }}</span>
    <span class="name" aria-hidden="true">
      @for (word of words(); track $index) {
        <span class="word">
          @for (letter of word; track letter.index) {
            <span [class]="letter.hand" (pointerenter)="redeal(letter.index)">{{
              letter.text
            }}</span>
          }
        </span>
      }
    </span>
  `,
  styleUrl: './dealt-name.scss',
})
export class DealtName {
  readonly name = input.required<string>();

  private readonly letters = linkedSignal(() => deal(this.name()));

  protected readonly words = computed(() => {
    const indexed = this.letters().map((letter, index) => ({ ...letter, index }));
    const spaces = indexed.filter(({ text }) => text === ' ').map(({ index }) => index);
    return [-1, ...spaces].map((space, word) => indexed.slice(space + 1, spaces[word]));
  });

  protected redeal(index: number): void {
    this.letters.update((letters) =>
      letters.map((letter, i) =>
        i === index
          ? {
              ...letter,
              hand: dealHand(letter.hand, letters[index - 1]?.hand, letters[index + 1]?.hand),
            }
          : letter,
      ),
    );
  }
}
