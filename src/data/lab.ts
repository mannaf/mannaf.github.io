/**
 * Mannaf Lab settings — edit here; no code changes needed elsewhere.
 * Longer introduction text lives in src/content/pages/lab-overview.md.
 */
export const LAB = {
  name: 'Mannaf Lab',
  /** Full name, used in search results (page description). */
  fullName: 'Collective Behavior & Complex Systems',
  /** Subtitle under "Mannaf Lab" in the lab header and on the lab's share image. */
  descriptor: 'Collective Behavior & Complex Systems',
  /** One honest line describing the lab's status. Change if the lab gains formal university recognition. */
  statusLine: 'A research group led by Md. Abde Mannaf, Department of Computer Science and Engineering, Northern University of Bangladesh.',
  /** Email used for lab enquiries and applications. */
  contactEmail: 'mannaf@nub.ac.bd',
  /** Research themes, in order of priority (shown on the lab overview). */
  themes: [
    {
      title: 'Collective behavior and multi-agent systems',
      text: 'How local interaction rules let groups integrate distributed information and produce coordinated, emergent behavior.',
      tone: 'indigo',
    },
    {
      title: 'Nonlinear waves and soliton dynamics',
      text: 'Soliton solutions, stability and bifurcation analysis of nonlinear and fractional partial differential equations.',
      tone: 'coral',
    },
    {
      title: 'Mathematical and data-driven modeling',
      text: 'Dynamical-systems models, simulation and data-driven inference of interaction rules in complex systems.',
      tone: 'teal',
    },
  ],
} as const;

/** Join Us page settings. */
export const JOIN = {
  welcome:
    'We welcome motivated students and researchers who are interested in collective behavior, nonlinear dynamics and mathematical modeling, and who enjoy combining mathematical analysis with computation.',
  checklist: [
    'A short introductory email',
    'Your research interests and why they fit the lab',
    'Your CV',
    'Academic transcripts',
    'Relevant project or research experience, if any',
  ],
  note: 'Applications are subject to availability and supervision capacity. Sending an application does not guarantee a place or funding.',
  fundingNote: 'Funding is not guaranteed. Eligibility, deadlines and availability are set by each funder; please check their official pages.',
};

/**
 * People categories on /lab/people/.
 * show: false hides the whole category (built and tested, ready for later).
 */
export const PEOPLE_CATEGORIES = {
  postdoc: { label: 'Postdoctoral Researchers', alumniLabel: 'Former Postdoctoral Researchers', show: false },
  phd: { label: 'PhD Researchers', alumniLabel: 'Former PhD Researchers', show: false },
  msc: { label: 'MSc Researchers', alumniLabel: 'Former MSc Researchers', show: true },
  undergraduate: { label: 'Undergraduate Researchers', alumniLabel: 'Former Undergraduate Researchers', show: true },
} as const;

/** Show category filter buttons on the People page when at least this many people are listed. */
export const PEOPLE_FILTER_THRESHOLD = 12;

/**
 * Gallery / Lab life.
 * - Photos come from events (their `gallery` list) and from albums in src/content/gallery/.
 * - The /lab/gallery/ page (and its menu item) appears once there are at least `minPhotos` photos,
 *   or straight away if you set forcePage: true.
 * - The lab overview shows the newest `overviewStrip` photos as soon as there is at least one.
 */
export const GALLERY = {
  forcePage: true, // on while there are fewer than 12 photos, so the dummy album is visible; set false to wait for 12
  minPhotos: 12,
  overviewStrip: 6,
};
