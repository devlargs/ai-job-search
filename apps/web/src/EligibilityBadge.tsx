import type { Eligibility } from '@ai-job-search/shared';

const LABEL: Partial<Record<Eligibility, { text: string; title: string }>> = {
  'ph-friendly': { text: 'PH-friendly', title: 'Names the Philippines as an accepted location' },
  apac: { text: 'APAC', title: 'Open to applicants in Asia-Pacific' },
  worldwide: { text: 'Worldwide', title: 'Open to applicants anywhere' },
  unknown: { text: 'Location unclear', title: 'We could not tell where this job accepts applicants from' },
};

/** The one shared eligibility badge (UI states convention): a warning for `unknown`, a chip for the open tags, nothing for `restricted`. */
export function EligibilityBadge({ eligibility }: { eligibility: Eligibility }) {
  const label = LABEL[eligibility];
  if (!label) return null;
  return (
    <span className={`badge badge-${eligibility}`} title={label.title}>
      {label.text}
    </span>
  );
}
