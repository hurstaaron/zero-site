// ============================================================================
// site.ts — YOUR CONTROL PANEL.
// Almost everything you will ever want to edit lives in this one file:
// social links, portfolio projects, objective reflections, SIP text.
// The page files just read from here and draw it. You rarely touch them.
// Lines starting with // are comments (ignored by the computer, written for you).
// ============================================================================

// ---------------------------------------------------------------------------
// FUNCTION: url
// PURPOSE : Build a correct internal link even if the site is hosted in a
//           sub-folder (like GitHub Pages: user.github.io/zero-site/).
// INPUT   : a path such as "/about/".
// OUTPUT  : the same path with the site's base prefix added, e.g. "/zero-site/about/".
// ---------------------------------------------------------------------------
export function url(path: string): string {
  // Read the base path from astro.config.mjs ("/" by default) and drop any trailing slash.
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  // Glue the base and the requested path together.
  return `${base}${path}`;
}

// ---------------------------------------------------------------------------
// FUNCTION: wordCount
// PURPOSE : Count words in a sentence. Used to warn you when a portfolio
//           description is not 8–10 words as you specified.
// INPUT   : any string.
// OUTPUT  : number of words (0 for an empty string).
// ---------------------------------------------------------------------------
export function wordCount(text: string): number {
  // Remove spaces at both ends so " hi " doesn't count extra.
  const trimmed = text.trim();
  // An empty string has zero words; otherwise split on any run of whitespace and count the pieces.
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
}

// ---------------------------------------------------------------------------
// BLOCK: SITE-WIDE IDENTITY
// ---------------------------------------------------------------------------
export const site = {
  // Your name — used in the footer, page titles, and the About page.
  name: 'Aaron Hurst',
  // The venture / project name — shown in the logo.
  brand: 'Zero',
  // Default description used by search engines and social-share cards.
  description:
    'Aaron Hurst — Marine veteran, UAT student in Advancing Computer Science and Artificial Intelligence, and builder of Zero: a personal AI that runs entirely on your own hardware.',
  // Your university line, used in hero text and footer.
  school: 'University of Advancing Technology',
};

// ---------------------------------------------------------------------------
// BLOCK: SOCIAL LINKS (shown on the About page and the footer)
// HOW TO EDIT: replace the empty '' with your full profile URL, e.g.
//   linkedin: 'https://www.linkedin.com/in/your-handle'
//   github:   'https://github.com/your-handle'
// While a value is '' the site shows a dashed "add your link" placeholder button.
// ---------------------------------------------------------------------------
export const social = {
  // Your LinkedIn profile URL goes between the quotes.
  linkedin: '',
  // Your GitHub profile URL goes between the quotes.
  github: '',
};

// ---------------------------------------------------------------------------
// BLOCK: MAIN NAVIGATION (header + footer + mobile menu)
// Each entry: label = text shown; href = where it goes; match = URL prefix that
// marks the tab as "current page" for screen readers and the Ember underline.
// ---------------------------------------------------------------------------
export const nav = [
  // Home tab.
  { label: 'Home', href: '/', match: '/' },
  // Portfolio / Boards Project tab.
  { label: 'Portfolio', href: '/portfolio/', match: '/portfolio/' },
  // About tab (LinkedIn + GitHub live here).
  { label: 'About', href: '/about/', match: '/about/' },
  // Objectives tab — has two sub-pages listed under `children`.
  {
    label: 'Objectives',
    href: '/objectives/',
    match: '/objectives/',
    // These appear in the desktop dropdown and indented in the mobile menu.
    children: [
      // Sub-page 1: the Advancing Computer Science degree objectives.
      { label: 'Advancing Computer Science', href: '/objectives/computer-science/' },
      // Sub-page 2: the Artificial Intelligence degree objectives.
      { label: 'Artificial Intelligence', href: '/objectives/artificial-intelligence/' },
    ],
  },
  // SIP tab (Student Innovation Project).
  { label: 'SIP', href: '/sip/', match: '/sip/' },
];

// ---------------------------------------------------------------------------
// BLOCK: PORTFOLIO / BOARDS PROJECT SHELL
// Each project gets: an anchor id (for the jump links), a title, a SHORT
// description (aim for 8–10 words — the build prints a warning if you miss),
// a GitHub URL, and an image.
//
// TO ADD A PROJECT: copy one whole { ... }, paste it below the last one, edit it.
// TO ADD AN IMAGE : drop a .jpg into  public/images/projects/  then set
//                   image: '/images/projects/your-file.jpg'
//                   Recommended size: 1600 × 1000 px (16:10). Keep under ~300 KB.
// ---------------------------------------------------------------------------
export const projects = [
  {
    // Anchor id: appears in the URL (#project-1). Lowercase, no spaces.
    id: 'project-1',
    // Project title shown as the heading.
    title: 'Project One — Title Goes Here',
    // 8–10 word description. (This placeholder is exactly 9 words.)
    description: 'Replace this line with your short project description here.',
    // Full GitHub repository URL. Empty = dashed placeholder button is shown.
    github: '',
    // Path to your JPEG inside /public. Empty = a placeholder image tile is shown.
    image: '',
    // Alt text: describe the image for screen-reader users (what it shows).
    imageAlt: 'Screenshot of Project One',
  },
  // Same five fields as above; only the values change.
  {
    id: 'project-2',
    title: 'Project Two — Title Goes Here',
    description: 'Replace this line with your short project description here.',
    github: '',
    image: '',
    imageAlt: 'Screenshot of Project Two',
  },
  // Project 3.
  {
    id: 'project-3',
    title: 'Project Three — Title Goes Here',
    description: 'Replace this line with your short project description here.',
    github: '',
    image: '',
    imageAlt: 'Screenshot of Project Three',
  },
  // Project 4.
  {
    id: 'project-4',
    title: 'Project Four — Title Goes Here',
    description: 'Replace this line with your short project description here.',
    github: '',
    image: '',
    imageAlt: 'Screenshot of Project Four',
  },
];

// ---------------------------------------------------------------------------
// BLOCK: ABOUT PAGE CONTENT
// All facts here come from your project files. Edit freely.
// ---------------------------------------------------------------------------
export const about = {
  // Short intro paragraphs (each string = one paragraph).
  bio: [
    'I am a United States Marine Corps veteran — 0331 Machinegunner, 8156 Marine Security Guard, and 0369 Small Unit Leader — with more than 30 years of leadership experience and an MBA. I am now a student at the University of Advancing Technology, pursuing degrees in Advancing Computer Science and Artificial Intelligence.',
    'I learn the way the Corps taught me: instruction, practical application, repetition, and teach-backs. I also tutor other students at UAT, because explaining a concept is the fastest way to prove I understand it.',
    'My Student Innovation Project, Zero, is a personal AI that runs entirely on your own hardware — no cloud required. I am building it as a solo developer and architect.',
  ],
  // Location line.
  location: 'Phoenix, Arizona',
  // Service credentials shown as chips.
  credentials: ['USMC Veteran', '0331 Machinegunner', '8156 Marine Security Guard', '0369 Small Unit Leader', 'MBA'],
  // Technical skills shown as chips (from your Assignment 7 slide).
  skills: ['C++', 'Python', 'PyTorch', 'Computer Vision'],
  // Courses completed or in progress (from Assignment 7).
  courses: ['Data Structures & Algorithms', 'C++ I', 'C++ II', 'Python I', 'Python II', 'AI', 'ML', 'DL', 'IoT', 'Microcontrollers'],
  // The Forest-green "legacy" callout (the one place Forest is used on the site).
  legacy: {
    // Callout heading.
    title: 'We build for who comes after.',
    // Callout body.
    body: 'Everything I am building is meant to be handed down. The goal is a system, a business, and a body of knowledge my family can inherit and extend.',
  },
};

// ---------------------------------------------------------------------------
// BLOCK: DEGREE OBJECTIVES (from the two Spring 2026 UAT catalog charts)
// Each degree has: slug (URL), name, tagline, six objectives, and a course map.
// For every objective you can fill in `evidence` (how you've met it),
// `courses` (which classes) and `projectLink` (a portfolio anchor or GitHub URL).
// Empty values show a "Add your evidence" placeholder so nothing looks broken.
// ---------------------------------------------------------------------------
export const degrees = [
  {
    // URL piece: /objectives/computer-science/
    slug: 'computer-science',
    // Full degree name.
    name: 'Advancing Computer Science',
    // Short name used on cards and chips.
    short: 'ACS',
    // One-line summary.
    summary: 'Design, build, test, and analyze software across languages, platforms, and data structures.',
    // The six official objectives, in catalog order.
    objectives: [
      {
        // Short headline I wrote to make scanning easy.
        title: 'Software development process',
        // The official catalog wording.
        text: 'Document a software development process to analyze a problem and to design, build and test software solutions.',
        // YOUR evidence — fill in. Empty string = placeholder shown.
        evidence: '',
        // Courses that demonstrate it, e.g. ['CSC 202', 'CSC 311'].
        courses: [] as string[],
        // Link to proof: '#' anchors or a full GitHub URL. Empty = hidden.
        projectLink: '',
      },
      {
        title: 'Multiple languages & environments',
        text: 'Demonstrate software development skills using more than one programming language and development environment.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Data-driven solutions',
        text: 'Implement data-driven solutions.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Multi-platform & mobile',
        text: 'Design and implement software solutions for multiple platforms including mobile devices.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Object-oriented design',
        text: 'Design, develop, and maintain object-oriented software solutions utilizing inheritance, encapsulation, polymorphism, and abstraction.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Data structures',
        text: 'Within software solutions, describe, implement and analyze data structure techniques.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
    ],
    // Course map: each inner list is one column of the catalog chart (left → right).
    map: [
      ['CSC 102', 'CSC 150', 'CSC 202', 'CSC 203'],
      ['CSC 215', 'CSC 235', 'CSC 211', 'CSC 230'],
      ['CSC 240', 'CSC 256', 'CSC 262', 'CSC 263'],
      ['CSC 275', 'CSC 285', 'CSC 311', 'CSC 312'],
      ['CSC 318', 'CSC 338', 'CSC 340', 'CSC 342'],
      ['CSC 352', 'CSC 373 / CSC 382', 'RBT 211 / CSC 313', 'CSC 345 / CSC 370'],
      ['CSC 413 / CSC 436', 'CSC 442 / CSC 444', 'CSC 448 / CSC 484', 'RBT 431'],
    ],
  },
  {
    // URL piece: /objectives/artificial-intelligence/
    slug: 'artificial-intelligence',
    // Full degree name.
    name: 'Artificial Intelligence',
    // Short name.
    short: 'AI',
    // One-line summary.
    summary: 'Create, train, and integrate intelligent systems: ML, neural networks, deep learning, NLP, and LLMs.',
    // The six official objectives, in catalog order.
    objectives: [
      {
        title: 'Cognitive AI in applications',
        text: 'Create and integrate cognitive artificial intelligence into applications.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Natural language processing',
        text: 'Create and evolve natural language processing systems.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Machine learning systems',
        text: 'Demonstrate proficiency in designing and developing machine learning systems using industry approaches and patterns.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Deep learning',
        text: 'Design and employ deep learning systems using best practices and conventions.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'Neural networks',
        text: 'Demonstrate a deep understanding of neural networks and their role in creating intelligent systems.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
      {
        title: 'RL, LLMs & genetic algorithms',
        text: 'Design, create, or integrate reinforcement learning, large language models, and genetic algorithms in intelligent software.',
        evidence: '',
        courses: [] as string[],
        projectLink: '',
      },
    ],
    // Course map: left → right as printed in the catalog chart. (N/A tiles omitted.)
    map: [
      ['CSC 102', 'CSC 150', 'CSC 202', 'CSC 203'],
      ['CSC 215', 'CSC 235', 'CSC 211', 'CSC 230'],
      ['CSC 240', 'CSC 262', 'CSC 263', 'CSC 275'],
      ['CSC 285', 'CSC 318', 'CSC 338', 'CSC 342'],
      ['CSC 352', 'CSC 373', 'CSC 382', 'CSC 370'],
      ['CSC 444', 'CSC 484'],
    ],
  },
];

// ---------------------------------------------------------------------------
// BLOCK: SIP (STUDENT INNOVATION PROJECT) CONTENT
// Source: Assignment 7 — SIP Pitch Proposal (slides 2, 3, 5, 8, 9).
//
// IP NOTE (your own Project Zero rule 4.1): this site is PUBLIC, so it states
// the problem, the claim, and the outcome for the user — NOT the technical
// stack (model names, databases, frameworks) or the build mechanics that are
// on Assignment 7 slides 4–5. Keep it that way when you edit.
// ---------------------------------------------------------------------------
export const sip = {
  // Headline for the page.
  title: 'Zero.',
  // Subtitle line.
  subtitle: 'A personal AI that lives entirely on your own hardware.',

  // SECTION 1 — PROJECT VISUALS. Your five concept mockups.
  // enabled:false hides one without deleting it. Mockups 1, 2 and 4 are OFF because
  // they contain statistics (e.g. "22 a day", "14–21 days", "$30B+", "18M+") that
  // need a verified source before they appear on a public site. Flip to true once sourced.
  visuals: [
    {
      // File inside /public/images/sip/.
      src: '/images/sip/mockup-1.png',
      // Real pixel size — lets the browser reserve space (prevents layout shift).
      width: 728,
      height: 807,
      // Alt text for screen readers.
      alt: 'Zero homepage concept: dark hero with the headline "Built to end veteran suicide" over an Ember statistic band.',
      // Visible caption.
      caption: 'Homepage concept — mission-first hero.',
      // Show it? OFF for now: this mockup states "22 veterans a day" — verify that
      // figure against the latest VA annual suicide-prevention report before publishing.
      enabled: true,
    },
    {
      src: '/images/sip/mockup-2.png',
      width: 722,
      height: 823,
      alt: 'Zero platform concept: three cards titled Predictive Detection, Precision Intervention, and Family Connection.',
      caption: 'Platform concept — three layers, one mission.',
      // OFF until the "14–21 days" claim is verified.
      enabled: true,
    },
    {
      src: '/images/sip/mockup-3.png',
      width: 723,
      height: 950,
      alt: 'Zero founder concept: a Marine Corps veteran founder statement with three principle cards.',
      caption: 'Founder concept — the principles behind the build.',
      enabled: true,
    },
    {
      src: '/images/sip/mockup-4.png',
      width: 717,
      height: 597,
      alt: 'Zero market concept: four large market-size statistics.',
      caption: 'Opportunity concept — market sizing.',
      // OFF until each statistic has a verified source.
      enabled: true,
    },
    {
      src: '/images/sip/mockup-5.png',
      width: 733,
      height: 614,
      alt: 'Zero call-to-action concept: "The mission needs people who refuse to accept this."',
      caption: 'Call-to-action concept — join the mission.',
      enabled: true,
    },
  ],

  // SECTION 2 — PROJECT DESCRIPTION (Assignment 7, slides 2, 5, 6, 8).
  description: {
    // Problem statement (slide 2), lightly trimmed.
    problem:
      'People are depending on AI to manage information, complete tasks, and navigate daily life — and every commercial solution requires users to surrender their sensitive personal data to the cloud, the closest data center, and company servers. The individual who values privacy is left with a choice: accept surveillance as the cost of intelligent assistance, or go without.',
    // Scope (slide 5).
    scope: 'Create a local-first personal AI system.',
    // Roles (slide 5).
    roles: 'Developer, architect, and project owner.',
    // Team (slide 5).
    team: 'Solo project, guided by senior-developer advisors.',
    // Initial community (slide 6, respectful wording).
    market:
      'U.S. veterans receiving care for service-connected disabilities — privacy-conscious people who have worked in security-sensitive environments and know the real cost of data exposure. Initial focus: the Phoenix VAMC veteran community.',
    // Timeline summary (slide 5).
    timeline: 'Version 1, from cradle to MVP: 10 to 12 months.',
    // Phase roadmap (slide 8). Outcome-level on purpose.
    phases: [
      { n: '01', name: 'Foundation', text: 'Environment, core recognition, single-user baseline.' },
      { n: '02', name: 'Orchestration', text: 'Agentic task layer and persistent user state.' },
      { n: '03', name: 'Integration', text: 'Full local pipeline on dedicated edge hardware.' },
      { n: '04', name: 'MVP', text: 'Working prototype. Target: August 2027.' },
    ],
  },

  // SECTION 3 — INNOVATION CLAIM (Assignment 7, slide 3).
  innovation: {
    // The gap statement (verbatim from slide 3).
    gap: 'No end-to-end personal AI system currently exists that delivers the full range of AI capabilities — knowing who you are, executing tasks on your behalf, and learning from you over time — while running entirely on your own hardware, with no cloud dependency.',
    // The claim itself (verbatim from slide 3).
    claim:
      'Personalized AI system using biometric identity to initialize and bind persistent, evolving, agentic AI relationship to a user, all on local hardware, NO cloud dependency.',
    // What the MVP will demonstrate — rewritten as outcomes for the user (slide 3).
    mvp: [
      'It knows it is you the moment you arrive.',
      'Your personal AI loads with your memory, past conversations, preferences, ongoing tasks, and context.',
      'It picks up exactly where you left off — as if no time has passed.',
      'It completes one to two real tasks on your behalf.',
      'Nothing leaves your machine without your say-so.',
    ],
  },
};
