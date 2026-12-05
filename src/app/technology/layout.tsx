import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Technology Stack — PyTorch, OpenCV, FastAPI, Next.js & Edge AI',
  description: 'Explore our air-gapped AI engineering stack: Python, PyTorch, OpenCV, NVIDIA Jetson edge deployment, FastAPI, PostgreSQL, pgvector, and Docker.',
  path: '/technology',
});

export default function TechnologyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
