import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Industries Served — Manufacturing, Automotive, CA Firms & SaaS',
  description: 'How Moh-AI Tech deploys practical AI across CNC machining, automotive components, foundries, Chartered Accountancy firms, and software startups.',
  path: '/industries',
});

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
