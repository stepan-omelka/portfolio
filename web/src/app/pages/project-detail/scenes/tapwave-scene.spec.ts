import { TestBed } from '@angular/core/testing';
import { Project } from '../../../core/models';
import { TapwaveScene } from './tapwave-scene';

const project: Project = {
  slug: 'tapwave',
  title: 'Tapwave',
  tagline: '',
  summary: 'A rhythm game.',
  description: [],
  year: 2026,
  role: 'Developer',
  frontend: 'Angular',
  backend: 'Spring Boot',
  tags: [],
  links: [],
  status: 'live',
  milestones: [],
  ongoing: false,
};

const FIRST_CIRCLE_DUE = 1040;
const BEAT = 520;

describe('TapwaveScene', () => {
  beforeEach(() => {
    vi.useFakeTimers({
      toFake: ['performance', 'requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function startSample() {
    const fixture = TestBed.createComponent(TapwaveScene);
    fixture.componentRef.setInput('project', project);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLButtonElement>('[aria-label="Start the sample"]')?.click();
    fixture.detectChanges();

    const wait = (milliseconds: number) => {
      vi.advanceTimersByTime(milliseconds);
      fixture.detectChanges();
    };
    const pressZ = () => {
      dispatchEvent(new KeyboardEvent('keydown', { key: 'z' }));
      fixture.detectChanges();
    };
    return { el, wait, pressZ };
  }

  it('gives full accuracy and combo for hitting every circle on the beat', () => {
    const { el, wait, pressZ } = startSample();

    wait(FIRST_CIRCLE_DUE);
    pressZ();
    Array.from({ length: 8 }).forEach(() => {
      wait(BEAT);
      pressZ();
    });
    wait(1000);

    expect(el.querySelector('[role="status"]')?.textContent).toContain('100.0%');
    expect(el.querySelector('[role="status"]')?.textContent).toContain('longest combo 9 of 9');
  });

  it('ends with no accuracy when no circle is hit, and can be played again', () => {
    const { el, wait } = startSample();

    wait(7000);
    expect(el.querySelector('[role="status"]')?.textContent).toContain('0.0%');

    const again = [...el.querySelectorAll('button')].find(
      (button) => button.textContent?.trim() === 'Play again',
    );
    again?.click();
    wait(0);
    expect(el.textContent).toContain('Hit when the ring closes');
  });

  it('leaves a circle in play when it is hit far too early', () => {
    const { el, wait, pressZ } = startSample();

    wait(FIRST_CIRCLE_DUE - 500);
    pressZ();
    expect(el.textContent).toContain('0×');

    wait(500);
    pressZ();
    expect(el.textContent).toContain('1×');
  });
});
