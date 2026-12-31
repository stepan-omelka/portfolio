import { TestBed } from '@angular/core/testing';
import { Technology } from '../../../core/models';
import { TechnologyCard } from './technology-card';

describe('TechnologyCard', () => {
  let report: (isIntersecting: boolean) => void;

  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          report = (isIntersecting) => callback([{ isIntersecting }]);
        }
        observe() {}
        disconnect() {}
      },
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  async function render(technology: Technology) {
    const fixture = TestBed.createComponent(TechnologyCard);
    fixture.componentRef.setInput('technology', technology);
    await fixture.whenStable();
    return { fixture, card: fixture.nativeElement as HTMLElement };
  }

  it.each(['python', 'typescript', 'angular', 'rxjs', 'claude-code'] as const)(
    'has a described picture for %s',
    async (slug) => {
      const { card } = await render({ slug, name: 'Name', note: null });

      expect(card.querySelector('svg[role="img"]')?.getAttribute('aria-label')).toBeTruthy();
      expect(card.querySelector('p')).toBeNull();
    },
  );

  it('animates only while it is on the screen', async () => {
    const { fixture, card } = await render({ slug: 'python', name: 'Python', note: 'A note.' });
    expect(card.classList).not.toContain('playing');

    report(true);
    await fixture.whenStable();
    expect(card.classList).toContain('playing');

    report(false);
    await fixture.whenStable();
    expect(card.classList).not.toContain('playing');
  });
});
