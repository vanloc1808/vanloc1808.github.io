/* =========================================================
   ACTIVITIES
   Academic service, events and community work outside the
   day job. Grouped by kind; newest first within a group.
   ========================================================= */

export type ActivityKind = 'service' | 'event' | 'community';

export interface ActivityGroup {
  id: ActivityKind;
  /** Section eyebrow and SubNav label. */
  label: string;
  heading: string;
  /** Singular / plural noun for the section count. */
  noun: [string, string];
}

export const ACTIVITY_GROUPS: ActivityGroup[] = [
  { id: 'service', label: 'Service', heading: 'Reviewing for the community', noun: ['role', 'roles'] },
  { id: 'event', label: 'Events', heading: 'Hackathons and gatherings', noun: ['event', 'events'] },
  { id: 'community', label: 'Community', heading: 'Clubs and contests', noun: ['role', 'roles'] },
];

export interface ActivityEntry {
  kind: ActivityKind;
  /** Date or span, in the same style as Experience ("Feb 21, 2026", "2021 — Present"). */
  period: string;
  /** What I did: "Reviewer", "Participant". */
  role: string;
  /** The event, workshop or club. Rendered in italics after the role. */
  name: string;
  /** Who runs it: organizer, host conference or school. */
  host: string;
  hostHref?: string;
  location: string;
  /** HTML string — may contain <a> and <em>. Omit when the title says it all. */
  descHtml?: string;
}

export const activityEntries: ActivityEntry[] = [
  {
    kind: 'service',
    period: '2025',
    role: 'Reviewer',
    name: '1st Workshop on Ambiguous Object Analysis in Computer Vision (AOCV)',
    host: "ACM Multimedia 2025 (ACM MM'25)",
    hostHref: 'https://acmmm2025.org/',
    location: 'Remote',
    descHtml: 'Reviewed submissions to the first AOCV workshop, held with ACM Multimedia 2025 in Dublin.',
  },
  {
    kind: 'event',
    period: 'Feb 21, 2026',
    role: 'Participant',
    name: 'Gemini 3 Hackathon Tokyo (Gemini 3 ハッカソン 東京)',
    host: 'Cerebral Valley and Google DeepMind',
    location: 'Tokyo, Japan',
    descHtml:
      'A <a href="https://cerebralvalley.ai/e/gemini-3-tokyo-hackathon/details" target="_blank" rel="noopener noreferrer">hackathon</a> on building with the Gemini API. Built <a href="/work#live"><em>Doodle Duel (Jankenpon)</em></a>, a real-time party game that reinvents rock-paper-scissors: players draw, and the Gemini API classifies the drawings and picks the winner.',
  },
  {
    kind: 'community',
    period: '2022 — 2027',
    role: 'Organizing Committee Member',
    name: 'Olympia Contest',
    host: 'Lê Quý Đôn High School for Gifted Students, Ho Chi Minh City',
    location: 'Ho Chi Minh City, Vietnam',
  },
  {
    kind: 'community',
    period: '2021 — Present',
    role: 'Founding Member & Consultant',
    name: 'Olympia Club',
    host: 'Lê Quý Đôn High School for Gifted Students, Ho Chi Minh City',
    location: 'Ho Chi Minh City, Vietnam',
    descHtml:
      'Co-founded and advise a club for students drawn to the quiz show <em>Road to Mount Olympia</em> (Đường lên đỉnh Olympia), and to knowledge in general.',
  },
];
