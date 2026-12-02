import type { Metadata } from 'next';
import { ACTIVITY_GROUPS, activityEntries } from '@/data/activities';
import SubNav from '@/components/SubNav';
import { CareerList, type TimelineItem } from '@/components/display';
import { PageHeader, Section } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Activities — Van-Loc Nguyen',
  description: 'Reviewing, hackathons and community work outside the day job.',
  alternates: {
    canonical: '/activities',
    types: { 'text/markdown': '/activities.md' },
  },
};

/* =========================================================
   ACTIVITIES — academic service, events, community.
   ========================================================= */

export default function ActivitiesPage() {
  const groups = ACTIVITY_GROUPS.map((g) => ({
    ...g,
    items: activityEntries
      .filter((a) => a.kind === g.id)
      .map<TimelineItem>((a) => ({
        period: a.period,
        institution: a.host,
        institutionHref: a.hostHref,
        location: a.location,
        title: a.role,
        emphasis: a.name,
        descHtml: a.descHtml,
      })),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        name="Activities"
        title={<em>Activities</em>}
        dek="Reviewing, hackathons and community work outside the day job. Newest first within each group."
      />
      <SubNav items={groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length }))} />

      {groups.map((g) => (
        <Section
          key={g.id}
          id={g.id}
          eyebrow={g.label}
          heading={g.heading}
          count={`${g.items.length} ${g.items.length === 1 ? g.noun[0] : g.noun[1]}`}
        >
          <CareerList items={g.items} />
        </Section>
      ))}
    </>
  );
}
