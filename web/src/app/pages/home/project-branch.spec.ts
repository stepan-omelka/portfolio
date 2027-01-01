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
  milestones: [
    { period: 'Mar 2026', title: 'New design' },
    { period: 'Jan 2026', title: 'First version' },
  ],
  ongoing: false,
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

  function milestones(el: HTMLElement) {
    return [...el.querySelectorAll('.milestones li')].map((li) => li.textContent?.trim());
  }

  it('lists the milestones on a branch that came back', () => {
    const el = render();

    expect(milestones(el)).toEqual(['Mar 2026 New design', 'Jan 2026 First version']);
    expect(el.querySelectorAll('app-graph-lane .bend').length).toBe(2);
  });

  it('leaves the branch of an ongoing project open and says so', () => {
    const el = render({ ongoing: true });

    expect(milestones(el)[0]).toBe('Now Still building');
    expect(el.querySelectorAll('app-graph-lane .bend').length).toBe(1);
  });

  it('says that a project is not there yet, without milestones', () => {
    const el = render({ status: 'placeholder', milestones: [] });

    expect(el.textContent).toContain('Coming soon');
    expect(el.querySelector('.milestones')).toBeNull();
  });

  it('shows the screen of a project that has one', () => {
    expect(render({ slug: 'dovolena' }).querySelector('.screen img')).not.toBeNull();
    expect(render().querySelector('.screen img')).toBeNull();
  });

  it('mutes the video, as browsers only autoplay silent ones', () => {
    const video = render({ slug: 'tapwave' }).querySelector('video');

    expect(video?.muted).toBe(true);
    expect(video?.autoplay).toBe(true);
  });

  it('names the project in every link', () => {
    const el = render({ links: [{ label: 'Live site', url: 'https://example.com' }] });

    const names = [...el.querySelectorAll('.link-row a')].map((link) => link.textContent?.trim());
    expect(names).toEqual(['Live site: Project One (opens in a new tab)', 'About it: Project One']);
  });
});
