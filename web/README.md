# Web

Everything the visitor sees - an [Angular 22](https://angular.dev) single-page app, zoneless and
built on signals. It renders the home page (introduction, projects, experience, how it started,
contact) and a detail page per project, and reads all of its content from the
[`api`](../api/README.md) over HTTP.

## ⚙️ How it's wired

- **Content comes from the API, never from this project.**
  [`PortfolioContent`](./src/app/core/portfolio-content.ts) loads the profile and the projects once
  and shares them between the header, the footer and the home page; the detail page fetches its
  own project by slug. While the content loads or fails, the home page shows a loading state or a
  _Try again_ button.
- **Every API URL starts from the [`API_BASE_URL`](./src/app/core/api-base-url.ts) token**,
  `/api`. It is the same origin in development (proxied) and in production (one app) - see
  [_Architecture_](../ARCHITECTURE.md).
- **[`models.ts`](./src/app/core/models.ts) is a hand-made copy of the API's types.** Change it
  together with `api/src/lib/`; nothing checks that they agree.
- **Routes** ([`app.routes.ts`](./src/app/app.routes.ts)): `/`, `/projects/:slug` and a not-found
  page, all lazy-loaded. The `:slug` param arrives as a component input. The header's section links
  (`/#projects`, `/#experience`, `/#about`, `/#contact`) rely on the router's anchor scrolling,
  offset by the sticky header's height.
- **The contact form** posts JSON to `POST /api/contact` and maps the API's error codes to
  messages. Its length limits repeat the API's validation in `api/src/lib/contact.ts`, and its
  hidden `website` field is a honeypot that people must never see or fill in.

## 🎨 Styling

- **The home page is a Git graph**, newest first. Each row draws its own piece of it with
  [`graph-lane.ts`](./src/app/pages/home/graph-lane.ts), so rows must touch: space between them
  goes in their padding, never in a margin. A project is a branch in its own colour with a dot for
  every milestone ([`project-branch.ts`](./src/app/pages/home/project-branch.ts)), which stays open
  while I'm still building it. FlowUp is a branch too, with a dot for every client project.
- **Pictures tell the story, words stay short.** The screens of the running apps are in
  [`public/screens/`](./public/screens), the drawings in [`public/drawings/`](./public/drawings).
  [`public/designs/`](./public/designs) has the designs this page could have had, for the Claude
  Code card. A client's product is only ever drawn. A project without a screen or a colour still gets a branch.
- **A technology is a card with an animated drawing**, one component each in
  [`technologies/`](./src/app/pages/home/technologies). The base styles draw the still picture that
  visitors with reduced motion see, so it must make sense without the animation.
  [`logos/angular.svg`](./public/logos/angular.svg) is the Angular team's logo from `ng new`,
  licensed under [CC BY 4.0](https://angular.dev/press-kit); don't alter it.
- **Everything else is ink on paper**, in Overpass (self-hosted through
  `@fontsource-variable/overpass`, registered in `angular.json`). Colours, fonts, spacing and radii
  are CSS custom properties in [`styles.scss`](./src/styles.scss) (`--bg`, `--fg`, `--muted`,
  `--border`, `--danger`, …), with a light and a dark set. Components use only these, so both
  themes stay correct; a colour of a project has a value for each theme (`light-dark()`).
- **The theme follows the OS** until the visitor uses the toggle; the choice is saved in
  `localStorage`. [`ThemeService`](./src/app/core/theme.ts) applies it, and an inline script in
  [`index.html`](./src/index.html) applies the same logic before Angular boots, so the page never
  flashes the wrong theme - change the two together.
- **Each project's page looks like the project.** It opens with a scene from
  [`scenes/`](./src/app/pages/project-detail/scenes), in the project's own colours, typeface and
  pictures, the same in both themes. The text below it uses the usual variables, which
  [`project-worlds.scss`](./src/app/pages/project-detail/project-worlds.scss) sets to the
  project's colours for the light and the dark theme. A project without a scene keeps the
  portfolio's own look, so a new one works without either.
- Component styles live in the component's `.scss` file, or inline for a small component.

## 💻 Development

```sh
npm run dev                            # from the root: this app on :4300, the API on :3300
npm --prefix web run build             # production build in web/dist/web/browser/
cd web && npx prettier --write <files> # format the files you changed
```

`npm run dev:web` alone starts only this app; every `/api` request then fails, because
[`proxy.conf.json`](./proxy.conf.json) forwards them to the API dev server on port 3300. See
[`CONTRIBUTING.md`](../CONTRIBUTING.md) for the other commands.

## 🧪 Testing

```sh
npm --prefix web test -- --watch=false   # every *.spec.ts once, in jsdom
```

- Answer HTTP requests through `HttpTestingController` (`provideHttpClient()` plus
  `provideHttpClientTesting()`), and call `http.verify()` after each test so that an unexpected
  request fails it.
- Set a component's inputs with `fixture.componentRef.setInput(…)`.

See the [testing strategy](../docs/testing-strategy.md) for what to test and how.
