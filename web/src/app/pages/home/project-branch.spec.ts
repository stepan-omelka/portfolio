import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Project } from '../../core/models';
import { ProjectBranch } from './project-branch';

const project: Project = {
  slug: 'project-01',
  title: 'Project One',
  tagline: 'A tagline.',
  summary: 'A summary.',
  description: [],
  year: null,
  role: 'Developer',
  frontend: 'Angular',
  backend: 'Spring Boot',
  tags: ['Angular', 'Angular'],
  links: [],
  status: 'live',
  commits: [
    { date: '2026-01-01', count: 11 },
    { date: '2026-01-05', count: 1 },
  ],
};

describe('ProjectBranch', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  function render(overrides: Partial<Project> = {}) {
    const fixture = TestBed.createComponent(ProjectBranch);
    fixture.componentRef.setInput('project', { ...project, ...overrides });
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('draws a dot for every commit, the newest day on top', () => {
    const el = render();

    const tops = [...el.querySelectorAll<HTMLElement>('.dots i')].map((dot) => dot.style.top);
    expect(tops).toEqual(['16%', ...Array<string>(11).fill('84%')]);
    expect(el.querySelector('.commits')?.textContent).toBe('12 commits');
  });

  it('says that a project is not there yet, and counts no commits', () => {
    const el = render({ status: 'placeholder', commits: [] });

    expect(el.textContent).toContain('Coming soon');
    expect(el.textContent).not.toContain('commits');
  });

  it('shows the screen of a project that has one', () => {
    expect(render({ slug: 'dovolena' }).querySelector('.screen img')).not.toBeNull();
    expect(render().querySelector('.screen img')).toBeNull();
  });

  it('names the project in every link', () => {
    const el = render({ links: [{ label: 'Live site', url: 'https://example.com' }] });

    const names = [...el.querySelectorAll('.link-row a')].map((link) => link.textContent?.trim());
    expect(names).toEqual(['Live site: Project One (opens in a new tab)', 'About it: Project One']);
  });
});
