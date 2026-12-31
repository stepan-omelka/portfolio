import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ClientProject, Profile } from '../../core/models';
import { Home } from './home';

const profile: Profile = {
  name: 'Test Person',
  role: 'Developer',
  intro: '',
  employer: '',
  clientWorkIntro: '',
  clientWorkTechnologies: [],
  clientWork: [],
  milestones: [],
  email: 'test@example.com',
  phone: '+420 123 456 789',
  links: [],
};

describe('Home contact section', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  async function render(p: Profile) {
    const fixture = TestBed.createComponent(Home);
    const http = TestBed.inject(HttpTestingController);
    TestBed.tick();
    http.expectOne('/api/profile').flush(p);
    http.expectOne('/api/projects').flush([]);
    await fixture.whenStable();
    return fixture.nativeElement.querySelector('#contact') as HTMLElement;
  }

  it('links the email and the phone number', async () => {
    const contact = await render(profile);

    expect(contact.querySelector('a.email')?.getAttribute('href')).toBe('mailto:test@example.com');
    const phone = contact.querySelector('a.phone');
    expect(phone?.textContent?.trim()).toBe('+420 123 456 789');
    expect(phone?.getAttribute('href')).toBe('tel:+420123456789');
  });

  it('hides the phone when there is none', async () => {
    const contact = await render({ ...profile, phone: null });

    expect(contact.querySelector('a.phone')).toBeNull();
  });
});

describe('Home introduction', () => {
  it('says what I am looking for', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(Home);
    const http = TestBed.inject(HttpTestingController);
    TestBed.tick();
    http.expectOne('/api/profile').flush({
      ...profile,
      intro: 'Looking for a role.',
    });
    http.expectOne('/api/projects').flush([]);
    await fixture.whenStable();

    const hero = fixture.nativeElement.querySelector('.hero') as HTMLElement;
    expect(hero.textContent).toContain('Looking for a role.');
  });
});

describe('Home experience section', () => {
  const forecastEditor: ClientProject = {
    title: 'Weather forecast editor',
    period: '2026',
    technology: 'SvelteKit',
    contribution: 'Set up the frontend',
    drawing: 'weather.svg',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  async function render(p: Profile) {
    const fixture = TestBed.createComponent(Home);
    const http = TestBed.inject(HttpTestingController);
    TestBed.tick();
    http.expectOne('/api/profile').flush(p);
    http.expectOne('/api/projects').flush([]);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('lists each client project with its title, period, contribution and drawing', async () => {
    const page = await render({ ...profile, employer: 'Acme', clientWork: [forecastEditor] });

    const section = page.querySelector('[aria-labelledby="experience-title"]');
    expect(section?.querySelector('h2')?.textContent).toBe('Acme');
    const item = section?.querySelector('li.client-project');
    expect(item?.querySelector('h3')?.textContent).toBe('Weather forecast editor');
    expect(item?.querySelector('.title p')?.textContent).toBe('SvelteKit');
    expect(item?.textContent).toContain('Set up the frontend, 2026');
    expect(item?.querySelector('img')?.getAttribute('src')).toBe('/drawings/weather.svg');
  });

  it('comes after the projects and before how I started', async () => {
    const page = await render({
      ...profile,
      employer: 'Acme',
      clientWork: [forecastEditor],
      milestones: [{ title: 'First game', note: null, credit: null, drawing: 'game.svg' }],
    });

    const headings = [...page.querySelectorAll('h2')].map((h2) => h2.textContent);
    expect(headings).toEqual(['Projects', 'Acme', 'Before that', 'Contact']);
  });

  it('hides the section when there is no client work', async () => {
    const page = await render(profile);

    expect(page.querySelector('[aria-labelledby="experience-title"]')).toBeNull();
    expect(page.querySelector('#projects')).not.toBeNull();
  });
});
