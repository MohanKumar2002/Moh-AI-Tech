import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Chennai Automotive Component AI Quality Inspection',
  description: 'Sub-millimeter edge AI defect inspection and Tier-1 tolerance verification for Chennai and Sriperumbudur automotive component suppliers.',
  path: '/solutions/chennai-auto-components',
});

export default function ChennaiAutoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
