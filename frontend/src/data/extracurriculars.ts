export interface FeaturedTripPhoto {
  id: string;
  src: string;
  caption: string;
  alt: string;
}

export interface FeaturedTrip {
  title: string;
  subtitle: string;
  date: string;
  photos: FeaturedTripPhoto[];
  intro: string;
  moments: { place: string; detail: string }[];
  closing: string;
}

export interface JourneyChapter {
  id: string;
  numeral: string;
  period: string;
  title: string;
  roleLine: string;
  story: string;
  moments: { title: string; note: string }[];
}

export interface OrganizationSeal {
  numeral: string;
  name: string;
  role: string;
  period: string;
  summary: string;
}

export interface ActivityPhoto {
  id: string;
  src: string;
  alt: string;
}

export const FEATURED_TRIP: FeaturedTrip = {
  title: "One Week in the Alps",
  subtitle: "Global Engineering Fellowship Travel Week",
  date: "August 2026",
  photos: [
    {
      id: "trip-1",
      src: "/media/featured/trip-1.svg",
      caption: "With our international cohort after presenting our research pitch",
      alt: "Sample fellowship team standing at the research symposium",
    },
    {
      id: "trip-2",
      src: "/media/featured/trip-2.svg",
      caption: "Keynote roundtable on the future of industrial engineering and AI",
      alt: "Sample keynote roundtable session",
    },
    {
      id: "trip-3",
      src: "/media/featured/trip-3.svg",
      caption: "Robotics and automation lab tour with fellow scholars",
      alt: "Sample industrial robotics lab visit",
    },
    {
      id: "trip-4",
      src: "/media/featured/trip-4.svg",
      caption: "Cultural exchange evening with fellows from around the world",
      alt: "Sample international cultural night",
    },
    {
      id: "trip-5",
      src: "/media/featured/trip-5.svg",
      caption: "Over 60 engineering fellows gathered outdoors during the summit",
      alt: "Sample cohort group gathering",
    },
    {
      id: "trip-6",
      src: "/media/featured/trip-6.svg",
      caption: "Quiet afternoon view from the Alpine ridge overlook",
      alt: "Sample mountain summit overlook",
    },
  ],
  intro:
    "For one week in August 2026, over 60 engineering fellows from around the world came together for industrial research visits, executive presentations, cultural nights, and mountain trails.",
  moments: [
    {
      place: "Industrial Research Center",
      detail:
        "Got a look behind the scenes of applied R&D and discussed where hardware and energy systems are heading.",
    },
    {
      place: "Executive Board Pitch",
      detail:
        "Teamed up with fellows from five countries to pitch an AI-driven industrial optimization proposal directly to leadership.",
    },
    {
      place: "Robotics & Materials Labs",
      detail:
        "Explored autonomous robotics testbeds and saw sustainable manufacturing processes up close.",
    },
    {
      place: "Alpine Summit & Cohort",
      detail:
        "Stood on a high mountain summit and spent evenings trading engineering and life stories with 60+ peers.",
    },
  ],
  closing:
    "Arrived expecting a formal conference week. Left with friends across ten time zones.",
};

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: "year-1",
    numeral: "I",
    period: "2023 - 2024",
    title: "Starting From Scratch",
    roleLine: "Class Representative · Student Council · Stage Crew",
    story:
      "Joined the student council during week one of engineering and stepped up as Freshman Representative. Most of that first year was learning how a large faculty actually runs behind the scenes.",
    moments: [
      {
        title: "Representing 1,000+ Peers",
        note: "Carried student feedback directly to academic departments and helped coordinate exam and schedule improvements.",
      },
      {
        title: "First Taste of Large Events",
        note: "Built live tracking sheets for a 48-team campus tournament before stepping into a first logistics lead role.",
      },
    ],
  },
  {
    id: "year-2",
    numeral: "II",
    period: "2024 - 2025",
    title: "Finding My Stride",
    roleLine: "Scouting Clan · Safety Logistics · Freshman Orientation",
    story:
      "Year two shifted from helping out to running real pieces of campus life, from scouting operations to multi-hundred-person orientation days.",
    moments: [
      {
        title: "Scouting Clan Operations",
        note: "Introduced structured agreements, KPIs, a shared member database, and a milestone reward system across teams.",
      },
      {
        title: "Engineering Orientation",
        note: "Led verification zones and entrance flow so incoming cohorts moved smoothly through welcome sessions.",
      },
    ],
  },
  {
    id: "year-3",
    numeral: "III",
    period: "2025 - 2026",
    title: "Leading Two Clubs at Once",
    roleLine: "President at Tech Guild · President at Horizon Society",
    story:
      "Leading both a technical workshop society and a student well-being club tested everything about delegation, systems, and culture.",
    moments: [
      {
        title: "Tech Guild & AI Summit",
        note: "Delivered 15+ hands-on workshops to 400+ students, automated interview scheduling, and secured regional summit partnerships.",
      },
      {
        title: "Horizon Society & Culture Day",
        note: "Guided a 20-member team across Culture Day booths, campus well-being campaigns, and a community run.",
      },
      {
        title: "Annual Community Gathering",
        note: "Coordinated meal packing and evening programming for over 2,000 students and faculty members.",
      },
    ],
  },
  {
    id: "year-4",
    numeral: "IV",
    period: "Fall 2026",
    title: "Running the Stage",
    roleLine: "Lead Event Architect · Annual Graduation Ceremony",
    story:
      "Three years after taking on small tasks in week one, I ended up designing the floor plan for the entire Graduation Ceremony and coordinating the organizer team on stage.",
    moments: [
      {
        title: "2026 Graduation Ceremony",
        note: "Directed organizer crews and scout volunteers, designing stage flow, seating blocks, and graduate processions.",
      },
      {
        title: "Closing Ceremony Recognition",
        note: "Honored by faculty leadership and the student council for three years of community building.",
      },
    ],
  },
];

export const ORGANIZATION_SEALS: OrganizationSeal[] = [
  {
    numeral: "i",
    name: "Tech Guild",
    role: "President",
    period: "2025 - 2027",
    summary:
      "15+ technical workshops for 400+ students, automated recruitment workflows, and summit youth partnerships.",
  },
  {
    numeral: "ii",
    name: "Horizon Society",
    role: "President",
    period: "2025 - 2026",
    summary:
      "Led 20 members running Culture Day, stress-relief campaigns, and campus well-being initiatives.",
  },
  {
    numeral: "iii",
    name: "Student Council",
    role: "Core Event Organizer",
    period: "2023 - 2027",
    summary:
      "Community dinners, graduation ceremonies, welcome festivals, and freshman receptions.",
  },
  {
    numeral: "iv",
    name: "Scouting Rovers",
    role: "Senior Rover",
    period: "2024 - Present",
    summary:
      "Guiding rover crews in outdoor pioneering, team KPIs, and annual ceremonies.",
  },
];

const ACTIVITY_FILES: string[] = Array.from(
  { length: 20 },
  (_, i) => `/media/activities/frame-${String(i + 1).padStart(2, "0")}.svg`
);

export const ACTIVITY_PHOTOS: ActivityPhoto[] = ACTIVITY_FILES.map(
  (src, index) => ({
    id: `activity-photo-${index + 1}`,
    src,
    alt: `Campus and leadership archive photo ${index + 1}`,
  })
);
