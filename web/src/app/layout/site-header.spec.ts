import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { SiteHeader } from './site-header';

@Component({ template: '' })
class Page {}

describe('SiteHeader', () => {
  it('leaves the name out only on the home page, which opens with it', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: Page },
          { path: 'projects/:slug', component: Page },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    const fixture = TestBed.createComponent(SiteHeader);
    const router = TestBed.inject(Router);
    const isLeftOut = async (url: string) => {
      await router.navigateByUrl(url);
      await fixture.whenStable();
      return fixture.nativeElement.querySelector('.brand').classList.contains('here');
    };

    expect(await isLeftOut('/')).toBe(true);
    expect(await isLeftOut('/#about')).toBe(true);
    expect(await isLeftOut('/projects/tapwave')).toBe(false);
  });
});
