import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Moh-AI Research Lab — Edge Deep Learning & Human-Aware AI',
  description: 'Foundational R&D at Moh-AI Tech on adaptive prompt correction, human-aware factory gesture systems, and energy-efficient edge neural networks.',
  path: '/research',
});

export default function ResearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
