export interface NavItem {
  label: string;
  href: string;
}

export interface ChapterPortal {
  numeral: string;
  title: string;
  line: string;
  href: string;
}

export interface LifeMilestone {
  numeral: string;
  title: string;
  story: string;
  href?: string;
  linkLabel?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Career", href: "/career" },
  { label: "Activities", href: "/extracurriculars" },
  { label: "Personal", href: "/personal" },
  { label: "Digital Twin", href: "/twin" },
];

export const PROFILE = {
  displayName: "Alex Mercer",
  fullName: "Alex Mercer",
  coverQuote: "Early to bed, early to rise, work like hell, and advertise.",
  coverQuoteAuthor: "Arnold Schwarzenegger",
  headline: "Built to Build",
  subHeadline:
    "I lead people, build systems, and turn ambitious ideas into reality.",
  location: "Zurich, Switzerland",
  portraitLocation: "Alpine Ridge, Summit Overlook",
  email: "hello@example.com",
  phone: "+00 000 000 0000",
  linkedin: "https://www.linkedin.com/in/example-profile/",
  github: "https://github.com/MinaElHanash/victorian-silicon-portfolio",
  cvPath: "/CV.pdf",
  portraitImage: "/media/landing/portrait.svg",
  bioParagraphs: [
    "I'm Alex Mercer, an engineer by training, a leader by habit, and a builder by ambition.",
    "From my early days at university, I have always gravitated toward taking initiative, bringing people together, and turning disorganized efforts into something meaningful. Whether leading student organizations, running campus-wide events, or mentoring scout teams, I learned that real leadership is about creating direction, empowering people, and building systems that work.",
    "Technically, my interests revolve around digital verification and artificial intelligence. With a foundation in hardware engineering and machine learning, I am continuously exploring how emerging technologies, AI, and software can be used to solve problems and create new possibilities.",
    "But engineering is only one part of the bigger picture. I am fascinated by the process of building: building products, businesses, teams, and eventually something that outlasts me. I aspire to become an entrepreneur who creates lasting value and leaves work future generations can be proud of.",
    "My philosophy is simple: think long-term, execute consistently, empower others, and never stop building.",
  ],
  motto:
    "I lead people, build systems, and turn ambitious ideas into reality.",
  mottoCaption: "Built to Build",
};

export const LIFE_MILESTONES: LifeMilestone[] = [
  {
    numeral: "i",
    title: "Crossed Off the Alps",
    story:
      "Turned a bucket-list trip into reality: stood on an Alpine summit, stepped inside industrial R&D labs, and made friends across time zones.",
    href: "/extracurriculars#featured-trip",
    linkLabel: "See the trip",
  },
  {
    numeral: "ii",
    title: "Built Real Communities",
    story:
      "Started with small tasks in week one and grew into leading two campus organizations and running university-wide events.",
    href: "/extracurriculars",
    linkLabel: "Read the chapters",
  },
  {
    numeral: "iii",
    title: "Made Things With My Hands",
    story:
      "From string art and miniature pioneering towers to picking up the violin as a beginner, I enjoy learning crafts from zero.",
    href: "/personal",
    linkLabel: "See what I make",
  },
  {
    numeral: "iv",
    title: "Playing the Long Game",
    story:
      "Focused on building products, teams, financial freedom, and eventually a legacy that outlives a single chapter.",
    href: "/personal#notebook",
    linkLabel: "Open my notebook",
  },
];

export const CHAPTER_PORTALS: ChapterPortal[] = [
  {
    numeral: "I",
    title: "Career",
    line: "Digital verification, AI, and the technical tracks I build in.",
    href: "/career",
  },
  {
    numeral: "II",
    title: "Activities",
    line: "Fellowship travel, student leadership, scouts, and campus stories.",
    href: "/extracurriculars",
  },
  {
    numeral: "III",
    title: "Personal",
    line: "Violin, string art, pioneering models, and pages from my notebook.",
    href: "/personal",
  },
  {
    numeral: "IV",
    title: "Digital Twin",
    line: "Ask my AI twin anything about my work, travels, or thoughts.",
    href: "/twin",
  },
];
