import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Custom AI Product Engineering — Multi-Agent Systems, RAG & OCR',
  description: 'Custom AI agents, enterprise RAG knowledge platforms, computer vision pipelines, and local LLM engineering built for startups and global enterprises.',
  path: '/ai-product-engineering',
});

export default function AiProductEngineeringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
