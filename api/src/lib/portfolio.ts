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

/** A step worth telling in a project's history: a dot on its branch on the home page. */
export interface ProjectMilestone {
  /** e.g. "Mar 2026" */
  period: string;
  /** What was done, in two to four words. */
  title: string;
}

export interface Project {
  /** URL-safe identifier, used in /api/projects/[slug] and /projects/:slug. */
  slug: string;
  title: string;
  /** One short line next to the project's picture on the home page. */
  tagline: string;
  /** Shown as the project page's lead and in link previews. */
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
  /** Newest first, one to three. */
  milestones: ProjectMilestone[];
  /** I'm still building it, so its branch on the home page stays open. */
  ongoing: boolean;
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
  /** What I did on it, in a few words. */
  contribution: string;
  /** File name of its picture in `web/public/drawings/`: a drawing, never the client's screen. */
  drawing: string;
}

export interface Technology {
  /** Its animated picture in `web/src/app/pages/home/technologies/`. */
  slug: "python" | "typescript" | "angular" | "rxjs" | "claude-code";
  name: string;
  /** What I say about it; `null` leaves it to the picture. */
  note: string | null;
}

/** A point on the graph from before the projects. */
export interface Milestone {
  title: string;
  /** One more line under the title. */
  note: string | null;
  /** Names the author and license of a picture that isn't mine. */
  credit: Link | null;
  /** File name of its picture in `web/public/drawings/`. */
  drawing: string;
}

export interface Profile {
  name: string;
  role: string;
  /** Opens the home page, and describes it in link previews. */
  intro: string;
  /** Where the client work was done and when, e.g. "FlowUp, part-time, 2023 to 2026". */
  employer: string;
  /** Opens the Experience section, above the client work. */
  clientWorkIntro: string;
  /** Shown in the Experience section in this order; an empty list hides the section. */
  clientWork: ClientProject[];
  /** Cards after the client work; the last one is as wide as the page. */
  technologies: Technology[];
  /** End the graph, newest first. */
  milestones: Milestone[];
  email: string;
  /** Shown next to the email in the Contact section, e.g. "+420 123 456 789"; `null` hides it. */
  phone: string | null;
  links: Link[];
}

export const profile: Profile = {
  name: "Štěpán Omelka",
  role: "Junior Software Engineer",
  intro: "Junior Software Engineer in Brno, looking for a full-time role.",
  employer: "FlowUp, part-time, 2023 to 2026",
  clientWorkIntro: "I built web apps in TypeScript and Angular as part of a team.",
  clientWork: [
    {
      title: "Online learning platform",
      period: "2025 - 2026",
      contribution: "Webinar dashboard, course library, marketplace",
      drawing: "online-learning-platform.svg",
    },
    {
      title: "Code comment policy",
      period: "2026",
      contribution: "Rules for developers and coding agents",
      drawing: "code-comment-policy.svg",
    },
    {
      title: "Weather forecast editor",
      period: "2026",
      contribution: "Agents wrote the code, I tested each step",
      drawing: "weather-forecast-editor.svg",
    },
    {
      title: "Carbon calculator for buildings",
      period: "2025",
      contribution: "Charts, XML import, project archive",
      drawing: "carbon-calculator.svg",
    },
    {
      title: "Construction price catalogue",
      period: "2024",
      contribution: "Search with highlights, filters in the URL",
      drawing: "price-catalogue.svg",
    },
    {
      title: "Factory vehicle map",
      period: "2023 - 2024",
      contribution: "Live positions of vehicles",
      drawing: "vehicle-map.svg",
    },
  ],
  technologies: [
    {
      slug: "python",
      name: "Python",
      note: "My first language. When I need a script, I reach for it.",
    },
    {
      slug: "typescript",
      name: "TypeScript",
      note: "The language I use most, at FlowUp and in my own projects.",
    },
    { slug: "angular", name: "Angular", note: null },
    { slug: "rxjs", name: "RxJS", note: "State management." },
    {
      slug: "claude-code",
      name: "Claude Code",
      note: "My brief, the seven designs of this page it got me, and the one I picked.",
    },
  ],
  milestones: [
    {
      title: "Bachelor's degree in programming, Masaryk University",
      note: null,
      credit: null,
      drawing: "degree.svg",
    },
    {
      title: "Successful solver of KSI, an informatics seminar for high schoolers",
      note: "That got me into the Faculty of Informatics.",
      credit: { label: "Pictures by KSI, CC BY-NC 4.0", url: "https://ksi.fi.muni.cz" },
      drawing: "ksi.webp",
    },
    {
      title: "Where it started: my own osu! in Python",
      note: null,
      credit: null,
      drawing: "osu-clone.svg",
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
 * Your real projects, the most recently started first, as on a Git graph. Example:
 *
 *   {
 *     slug: "my-project",
 *     title: "My Project",
 *     tagline: "A few words for the home page.",
 *     summary: "One sentence for the project's page.",
 *     description: ["Paragraph one.", "Paragraph two."],
 *     year: 2026,
 *     role: "Full stack developer",
 *     frontend: "Angular",
 *     backend: "Spring Boot",
 *     tags: ["Angular", "Spring Boot", "PostgreSQL"],
 *     links: [{ label: "Live site", url: "https://example.com" }],
 *     status: "live",
 *     milestones: [{ period: "Dec 2026", title: "First version" }],
 *     ongoing: false,
 *   },
 */
const featuredProjects: Project[] = [
  {
    slug: "dovolena",
    title: "Holiday planner",
    tagline: "Paste a map link, get a trip. Claude can edit it too.",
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
    milestones: [
      { period: "Dec 2026", title: "Accounts for friends" },
      { period: "Dec 2026", title: "Claude can edit trips" },
      { period: "Dec 2026", title: "First version" },
    ],
    ongoing: true,
  },
  {
    slug: "tapwave",
    title: "Tapwave",
    tagline: "A rhythm game in the browser, inspired by osu!",
    summary:
      "Browser rhythm game inspired by osu!, entirely vibe coded. I'd like to add maps for songs I composed myself.",
    description: [
      "Hit circles as their approach ring closes, follow sliders and spin spinners to the rhythm of the song. For now it has generated placeholder maps. The plan is to build my own maps for songs I composed myself.",
      "The game is entirely vibe coded: the idea is mine, the code was written by Claude Code.",
      "The live version runs entirely in your browser and keeps your scores there. The Spring Boot server, which checks every play for a shared leaderboard, is in the source code.",
    ],
    year: 2026,
    role: "Personal project, vibe coded",
    frontend: "Angular",
    backend: "Spring Boot",
    tags: ["Vibe coded", "Angular", "Spring Boot"],
    links: [
      { label: "Play it", url: "https://tapwave-game.onrender.com" },
      { label: "Source code", url: "https://github.com/stepan-omelka/tapwave" },
    ],
    status: "live",
    milestones: [
      { period: "Nov 2026", title: "First playable version" },
    ],
    ongoing: false,
  },
  {
    slug: "pocmarano",
    title: "počmáráno",
    tagline: "An illustrator's website. She adds new work herself.",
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
    milestones: [
      { period: "Nov 2026", title: "Full-screen artworks" },
      { period: "Mar 2026", title: "Contact form" },
      { period: "Mar 2026", title: "First version" },
    ],
    ongoing: false,
  },
  {
    slug: "modrusa",
    title: "CM Modruša",
    tagline: "My band's website. Bookings land in the band's inbox.",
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
    milestones: [
      { period: "Dec 2026", title: "2026 video recap" },
      { period: "Nov 2026", title: "New design and photos" },
      { period: "Jan 2026", title: "First version" },
    ],
    ongoing: false,
  },
  {
    slug: "agedate",
    title: "Agedate",
    tagline: "Is your age gap OK? Half your age plus seven decides.",
    summary:
      "Meme app - judges an age gap by the half-your-age-plus-seven rule, makes an image for your story and has a game.",
    description: [
      "Agedate knows one rule: the younger one should be at least half the older one's age plus seven. Enter your age for your range, or two ages for a verdict on the couple, then post it as an image on an Instagram or Facebook story.",
      "There is also a game against the clock: two ages, pass or yikes?",
      "It began as a small Angular app. Coding agents then rebuilt it with a NestJS backend that draws the image of your range.",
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
    milestones: [
      { period: "Jan 2027", title: "Verdicts and a game" },
      { period: "Nov 2026", title: "Rebuilt with a backend" },
      { period: "Jan 2026", title: "First version" },
    ],
    ongoing: false,
  },
];

/**
 * Minimum number of projects on the page; empty ones are filled with "Coming soon" placeholders.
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
    tagline: `An Angular app with a ${backend} backend.`,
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
    milestones: [],
    ongoing: false,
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
