import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Moh-AI Recruiter AI — Autonomous Resume Screening & HR Agent',
  description: 'Cut hiring time-to-shortlist by 75% with semantic resume parsing, automated pre-screening interviews, and private ATS command center.',
  path: '/hr-recruiter',
  image: '/images/products/hr-poster.jpg',
});

export default function HrRecruiterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
