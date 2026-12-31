import { TestBed } from '@angular/core/testing';
import { DealtName } from './dealt-name';

describe('DealtName', () => {
  function render() {
    const fixture = TestBed.createComponent(DealtName);
    fixture.componentRef.setInput('name', 'Štěpán Omelka');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    return { fixture, el, letters: () => [...el.querySelectorAll('.word > span')] };
  }

  function expectNeighborsToDiffer(letters: Element[]) {
    letters
      .slice(1)
      .forEach((letter, i) => expect(letter.className).not.toBe(letters[i].className));
  }

  it('reads as the plain name', () => {
    const { el, letters } = render();

    expect(el.querySelector('.visually-hidden')?.textContent).toBe('Štěpán Omelka');
    expect(el.querySelector('.name')?.getAttribute('aria-hidden')).toBe('true');
    expect(letters().map((letter) => letter.textContent)).toEqual([...'ŠtěpánOmelka']);
  });

  it('letters no two neighbors alike', () => {
    const { el } = render();

    el.querySelectorAll('.word').forEach((word) => expectNeighborsToDiffer([...word.children]));
  });

  it('deals a touched letter anew', () => {
    const { fixture, el, letters } = render();
    const before = letters()[2].className;

    letters()[2].dispatchEvent(new Event('pointerenter'));
    fixture.detectChanges();

    expect(letters()[2].className).not.toBe(before);
    el.querySelectorAll('.word').forEach((word) => expectNeighborsToDiffer([...word.children]));
  });
});
