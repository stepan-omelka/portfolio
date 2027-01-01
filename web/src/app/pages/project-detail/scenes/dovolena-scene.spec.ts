import { TestBed } from '@angular/core/testing';
import { Project } from '../../../core/models';
import { DovolenaScene } from './dovolena-scene';

const project: Project = {
  slug: 'dovolena',
  title: 'Holiday planner',
  tagline: '',
  summary: 'A trip planner.',
  description: [],
  year: 2026,
  role: 'Developer',
  frontend: 'Thymeleaf',
  backend: 'Spring Boot',
  tags: [],
  links: [],
  status: 'live',
  milestones: [],
  ongoing: false,
};

describe('DovolenaScene', () => {
  it('shows what the chosen stop of the route is about', async () => {
    const fixture = TestBed.createComponent(DovolenaScene);
    fixture.componentRef.setInput('project', project);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const card = el.querySelector('[aria-live]');
    const budget = [...el.querySelectorAll('button')].find(
      (button) => button.textContent?.trim() === 'Budget',
    );
    expect(card?.textContent).toContain('mapy.com');

    budget?.click();
    await fixture.whenStable();

    expect(budget?.getAttribute('aria-pressed')).toBe('true');
    expect(el.querySelectorAll('[aria-pressed="true"]')).toHaveLength(1);
    expect(card?.textContent).toContain('who owes whom');
  });
});
