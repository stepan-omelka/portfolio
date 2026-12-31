import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Project } from '../core/models';
import { ProjectCard } from './project-card';

const project: Project = {
  slug: 'project-01',
  title: 'Project One',
  summary: 'A summary.',
  description: [],
  year: null,
  role: 'Developer',
  frontend: 'Angular',
  backend: 'Spring Boot',
  tags: ['Angular', 'Angular'],
  links: [],
  status: 'placeholder',
};

describe('ProjectCard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  function render(overrides: Partial<Project> = {}) {
    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', { ...project, ...overrides });
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('links to the project and says that it is not there yet', () => {
    const el = render();

    expect(el.textContent).toContain('Coming soon');
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/projects/project-01');
    expect(el.querySelectorAll('.tags-inline li').length).toBe(2);
  });

  it('takes the look of a project that has one', () => {
    const el = render({ slug: 'dovolena', status: 'live' });

    expect(el.dataset['world']).toBe('dovolena');
    expect(el.querySelector('app-project-art svg')).not.toBeNull();
    expect(el.textContent).not.toContain('Live');
  });

  it('names the project in every link', () => {
    const el = render({ links: [{ label: 'Live site', url: 'https://example.com' }] });

    const names = [...el.querySelectorAll('.link-row a')].map((link) => link.textContent?.trim());
    expect(names).toEqual([
      'About the project: Project One',
      'Live site: Project One (opens in a new tab)',
    ]);
  });
});
