/**
 * Portfolio content - the single source of truth served by the API.
 *
 * To add a project, put it in `featuredProjects` below. Every real project
 * takes over one "Coming soon" placeholder slot until all slots are filled.
 * Keep the shape in sync with `web/src/app/core/models.ts`.
 */

export type ProjectStatus = "live" | "in-progress" | "placeholder";

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  /** URL-safe identifier, used in /api/projects/[slug] and /projects/:slug. */
  slug: string;
  title: string;
  /** Shown on the project card, as the project page's lead and in link previews. */
  summary: string;
  /** Paragraphs shown on the project detail page. */
  description: string[];
  year: number | null;
  role: string;
  /** Frontend technology, e.g. "Angular". `null` if the project has no UI. */
  frontend: string | null;
  /** Backend technology, e.g. "Spring Boot" or "NestJS". `null` if frontend-only. */
  backend: string | null;
  tags: string[];
  links: Link[];
  status: ProjectStatus;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

/**
 * Something I worked on at FlowUp. Client products and their code belong to the clients, so never
 * name the product or the client here - not in `title`, nor in the text.
 */
export interface ClientProject {
  /** What the product is, e.g. "Weather forecast editor". */
  title: string;
  /** When I worked on it, e.g. "2025" or "2025 - 2026". */
  period: string;
  /** My part of the stack, e.g. "Frontend" or "Agentic development". */
  role: string;
  /** What the product is, in one or two sentences. */
  summary: string;
  /** What I built or did on it. */
  contribution: string;
  tags: string[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  /** Short line shown in the hero section. */
  intro: string;
  /** What I did last and what I'm looking for; shown under the intro. */
  availability: string;
  /** Paragraphs shown in the About section. */
  about: string[];
  /** Shown under the About text, each group as a comma-separated line. */
  skills: SkillGroup[];
  /** Where the client work was done, e.g. "FlowUp, part-time from 2023 to 2026". */
  employer: string;
  /** Opens the Experience section, above the client work. */
  clientWorkIntro: string;
  /** Shown in the Experience section in this order; an empty list hides the section. */
  clientWork: ClientProject[];
  email: string;
  /** Shown under the email in the Contact section, e.g. "+420 123 456 789"; `null` hides it. */
  phone: string | null;
  links: Link[];
}

export const profile: Profile = {
  name: "Štěpán Omelka",
  role: "Junior Software Engineer",
  location: "Brno, Czech Republic",
  intro:
    "I add features to web apps in TypeScript and Angular, and I work with coding agents. Now I'm learning backend.",
  availability:
    "I worked part-time at FlowUp from 2023 to 2026 and I'm looking for a full-time junior role with room to grow into full stack.",
  about: [
    "My own version of the rhythm game osu!, handmade in Python with pygame, was a bit rough, but it was the first project I was really proud of. Today I have a Bachelor's degree in Programming and Application Development from the Faculty of Informatics, Masaryk University.",
    "I enjoy delivering something people use, something that saves them time or money. The holiday planner started like that: I needed one place for a trip's route, travel, packing list and notes. Friends liked it, so I extended it for more people.",
    "I took up coding agents early and I'm good at steering them. I've tried Junie, Antigravity and Claude Code, I use MCP servers and skills, and I manage the context in my projects. I'm open about it: agents wrote my own projects on this site. Now I'm learning backend: Java, Spring Boot and SQL.",
    "Ideally I'd work hybrid in Brno. I like seeing people on site, and days at home save me the commute. Outside of work it's the gym, chess and playing in a band.",
  ],
  skills: [
    {
      label: "Main stack",
      items: ["TypeScript", "Angular", "RxJS", "HTML", "CSS/SCSS"],
    },
    {
      label: "Agentic development",
      items: ["Claude Code", "MCP servers", "reviewing AI-generated code"],
    },
    {
      label: "Backend (learning)",
      items: ["Java", "Spring Boot", "SQL"],
    },
    {
      label: "Tools",
      items: ["Git", "GitHub"],
    },
  ],
  employer: "FlowUp, a software house in Brno, part-time from 2023 to 2026",
  clientWorkIntro:
    "I added features to client apps in TypeScript and Angular as part of a team. We worked in sprints with estimation, standups, retrospectives and PR reviews, given and received. The client products belong to the clients, so they stay unnamed here, without links or source.",
  clientWork: [
    {
      title: "Online learning platform",
      period: "2025 - 2026",
      role: "Frontend / Full stack",
      summary: "A platform with courses, memberships and live webinars.",
      contribution:
        "Delivered the admin section and the webinar dashboard, and built the library of purchased courses and the marketplace item detail. Fixed a rounding bug that made the prices in the order summary not add up. Merged 85 pull requests in total.",
      tags: ["Angular", "TypeScript"],
    },
    {
      title: "Code comment policy",
      period: "2026",
      role: "Docs",
      summary: "FlowUp's rules for when a code comment or a doc earns its place.",
      contribution:
        "Wrote the policy, with good and bad examples, for developers and coding agents alike.",
      tags: ["Coding agents"],
    },
    {
      title: "Weather forecast editor",
      period: "2026",
      role: "Agentic development",
      summary:
        "A web app where meteorologists review and fill in the forecasts a weather company publishes.",
      contribution:
        "Worked in a fully agentic workflow: a senior developer set the plan, coding agents wrote the code and I tested the results step by step. In one feature I noticed that the avatar's initials relied on a dot in the user's email address, so they would break for other addresses. The team switched to a general avatar.",
      tags: ["SvelteKit", "TypeScript", "Coding agents"],
    },
    {
      title: "Carbon calculator for buildings",
      period: "2025",
      role: "Frontend",
      summary:
        "A platform for assessing the environmental impact of construction projects over their whole life cycle.",
      contribution: "Added ECharts graphs, an XML import form and a project archive.",
      tags: ["Angular", "TypeScript", "ECharts"],
    },
    {
      title: "Construction price catalogue",
      period: "2024",
      role: "Frontend",
      summary:
        "An online catalogue of construction work and material prices that cost estimators search and browse.",
      contribution:
        "Added a price archive, highlighting of the searched text in the results, and filters kept in the URL so a search can be shared.",
      tags: ["Angular", "TypeScript"],
    },
    {
      title: "Factory vehicle map",
      period: "2023 - 2024",
      role: "Frontend",
      summary: "A portal that shows where vehicles move around a factory.",
      contribution: "Built the login and an ECharts map of live vehicle positions.",
      tags: ["Angular", "TypeScript", "ECharts"],
    },
  ],
  email: "stepomelka@gmail.com",
  phone: "+420 601 326 874",
  links: [
    { label: "GitHub", url: "https://github.com/stepan-omelka" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/%C5%A1t%C4%9Bp%C3%A1n-omelka-238383370" },
  ],
};

/**
 * Your real projects, in the order they should appear. Example:
 *
 *   {
 *     slug: "my-project",
 *     title: "My Project",
 *     summary: "One sentence for the card.",
 *     description: ["Paragraph one.", "Paragraph two."],
 *     year: 2026,
 *     role: "Full stack developer",
 *     frontend: "Angular",
 *     backend: "Spring Boot",
 *     tags: ["Angular", "Spring Boot", "PostgreSQL"],
 *     links: [{ label: "Live site", url: "https://example.com" }],
 *     status: "live",
 *   },
 */
const featuredProjects: Project[] = [
  {
    slug: "pocmarano",
    title: "počmáráno",
    summary: "Portfolio website for an illustrator, who adds new work herself through a CMS.",
    description: [
      "Portfolio website of illustrator Tereza Cablíková (počmáráno): a gallery of illustrations, an about page, cooperation inquiries and contacts, in Czech and English.",
      "The artist manages her artworks and page texts herself in a CMS (Sanity). She doesn't have to contact a developer every time she wants to add something, which saves time for both of us.",
      "I handled the communication, development and operations on my own, and built the site with coding agents.",
    ],
    year: 2026,
    role: "Client work - solo communication, development and operations",
    frontend: "React (Next.js)",
    backend: "Next.js + Sanity CMS",
    tags: ["Client work", "Next.js", "Sanity"],
    links: [{ label: "Live site", url: "https://pocmarano.com" }],
    status: "live",
  },
  {
    slug: "modrusa",
    title: "CM Modruša",
    summary:
      "Website for the cimbalom band I play in, with a booking form that emails the band.",
    description: [
      "The official website of Cimbálová muzika Modruša, a young cimbalom band from Moravský Žižkov that plays folk music at public events, parties, corporate events and weddings. It introduces the band and its members and lets visitors send booking inquiries.",
      "An inquiry from the form goes to Resend, an email service, which delivers it to the band's inbox.",
      "I handled the communication, development and operations on my own, and built the site with coding agents.",
    ],
    year: 2026,
    role: "Website for my band - solo communication, development and operations",
    frontend: "React (Next.js)",
    backend: "Next.js + Resend",
    tags: ["For my band", "Next.js", "Resend"],
    links: [{ label: "Live site", url: "https://modrusa.cz" }],
    status: "live",
  },
  {
    slug: "dovolena",
    title: "Holiday planner",
    summary:
      "Trip web app with routes, bookings and a budget, which Claude can edit too, through MCP.",
    description: [
      "A trip planner in Czech, made for phones. Each trip switches on only the parts it needs: a route from a mapy.com link, stages for each day, bookings, notes, tasks, a shared budget and a packing list.",
      "The app is also an MCP server, an API made for AI agents. After signing in, Claude can read a trip and add bookings, places or expenses straight from a chat.",
      "Built with coding agents. The app is behind a sign-in and its source code is private.",
    ],
    year: 2026,
    role: "Personal project, built with coding agents",
    frontend: "Thymeleaf",
    backend: "Spring Boot",
    tags: ["MCP", "Spring Boot", "PostgreSQL"],
    links: [{ label: "Live site", url: "https://dovolena.onrender.com" }],
    status: "live",
  },
  {
    slug: "tapwave",
    title: "Tapwave",
    summary:
      "Browser rhythm game inspired by osu!, entirely vibe coded. I'd like to add maps for songs I composed myself.",
    description: [
      "Hit circles as their approach ring closes, follow sliders and spin spinners to the rhythm of the song. The game has a leaderboard and, for now, generated placeholder maps. The plan is to build my own maps for songs I composed myself.",
      "The game is entirely vibe coded: the idea is mine, the code was written by Claude Code.",
      "It runs on a free server, so the first visit after a quiet spell takes a minute or two while the server starts.",
    ],
    year: 2026,
    role: "Personal project, vibe coded",
    frontend: "Angular",
    backend: "Spring Boot",
    tags: ["Vibe coded", "Angular", "Spring Boot"],
    links: [
      { label: "Play it", url: "https://tapwave.onrender.com" },
      { label: "Source code", url: "https://github.com/stepan-omelka/tapwave" },
    ],
    status: "live",
  },
  {
    slug: "agedate",
    title: "Agedate",
    summary:
      "Meme app - a dating-range calculator (half your age plus seven) that turns your result into an image for your story.",
    description: [
      "Enter your age and Agedate shows your socially acceptable dating range by the half-your-age-plus-seven rule, then turns it into an image to post on an Instagram or Facebook story.",
      "It began as a small Angular app. Coding agents then rebuilt it with a NestJS backend that draws the image.",
    ],
    year: 2026,
    role: "Personal project, built with coding agents",
    frontend: "Angular",
    backend: "NestJS",
    tags: ["Angular", "NestJS", "TypeScript"],
    links: [
      { label: "Try it", url: "https://agedate.vercel.app" },
      { label: "Source code", url: "https://github.com/stepan-omelka/agedateinterval" },
    ],
    status: "live",
  },
];

/**
 * Minimum number of cards on the page; empty ones are filled with "Coming soon" placeholders.
 * 0 shows only the real projects.
 */
const SLOT_COUNT = 0;
const ORDINALS = ["One", "Two", "Three", "Four", "Five", "Six"];

/** Placeholder slots alternate between the two backends you work with. */
const PLACEHOLDER_STACKS = [
  { backend: "Spring Boot", tags: ["Angular", "Spring Boot", "Java"] },
  { backend: "NestJS", tags: ["Angular", "NestJS", "TypeScript"] },
];

function placeholderProject(index: number): Project {
  const n = String(index + 1).padStart(2, "0");
  const { backend, tags } = PLACEHOLDER_STACKS[index % PLACEHOLDER_STACKS.length];
  return {
    slug: `project-${n}`,
    title: `Project ${ORDINALS[index] ?? n}`,
    summary: `Placeholder - a full stack app with an Angular frontend and a ${backend} backend.`,
    description: [
      "Placeholder - what problem does this project solve, and for whom?",
      "Frontend: how the Angular app is structured - state, routing, the most interesting UI work.",
      `Backend: what the ${backend} API does - endpoints, data model, authentication, integrations.`,
      "What you learned, and what you would do differently next time.",
    ],
    year: null,
    role: "Full stack developer",
    frontend: "Angular",
    backend,
    tags,
    links: [],
    status: "placeholder",
  };
}

const emptySlots = Math.max(0, SLOT_COUNT - featuredProjects.length);

export const projects: Project[] = [
  ...featuredProjects,
  ...Array.from({ length: emptySlots }, (_, i) => placeholderProject(featuredProjects.length + i)),
];

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
