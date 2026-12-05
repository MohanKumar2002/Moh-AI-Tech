import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Footer from '@/components/layout/footer';
import { BLOG_POSTS_BY_SLUG } from '@/lib/blog-posts';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS_BY_SLUG[slug];
  if (!post) {
    return buildPageMetadata({
      title: 'Article Not Found',
      description: 'Moh-AI Tech engineering blog article.',
      path: `/blog/${slug}`,
    });
  }
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS_BY_SLUG[slug];

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.isoDate,
    author: {
      '@type': 'Person',
      name: 'Mohan Kumar S',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Moh-AI Tech',
      url: 'https://moh-ai-tech.com',
    },
    mainEntityOfPage: `https://moh-ai-tech.com/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <section style={{ padding: '120px 5% 80px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Link href="/blog" style={{ color: 'var(--accent-l)', textDecoration: 'none', display: 'inline-block', marginBottom: '28px', fontWeight: '600', fontSize: '14px' }}>
            ← Back to Blog
          </Link>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '18px', fontSize: '13px', color: 'var(--muted)', flexWrap: 'wrap' }}>
            <span style={{ background: 'var(--bg2)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: '6px', color: 'var(--text)', fontWeight: '600' }}>
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 style={{ fontFamily: 'var(--syne)', marginBottom: '32px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: '800', lineHeight: 1.2, color: 'var(--text)' }}>
            {post.title}
          </h1>

          <div
            className="article-content"
            style={{ fontSize: '17px', lineHeight: 1.8, color: 'var(--text)' }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div style={{ marginTop: '64px', padding: '36px 28px', background: 'var(--card)', border: '1px solid var(--border2)', borderRadius: '16px', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
            <h2 style={{ fontFamily: 'var(--syne)', fontSize: '22px', fontWeight: '800', marginBottom: '12px', color: 'var(--text)' }}>
              Ready to test this in your business?
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '24px', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
              Try our live tools directly or book a 15-minute discovery assessment with Mohan Kumar (Founder).
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={post.ctaHref} className="btn-primary" style={{ background: 'var(--grad)', color: '#fff', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '14px' }}>
                {post.ctaLabel}
              </Link>
              <Link href="/contact" className="btn-ghost" style={{ border: '1px solid var(--border2)', color: 'var(--text)', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '14px' }}>
                Request AI Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .article-content h2 { font-size: 26px; font-weight: 700; margin: 40px 0 16px; font-family: var(--syne); color: var(--text); }
        .article-content h3 { font-size: 20px; font-weight: 700; margin: 28px 0 12px; color: var(--text); }
        .article-content p { margin-bottom: 20px; color: var(--muted); }
        .article-content ul { margin-bottom: 24px; padding-left: 24px; }
        .article-content li { margin-bottom: 10px; color: var(--muted); }
        .article-content strong { color: var(--text); }
        .article-content a { color: var(--accent-l); text-decoration: underline; }
      `}} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Footer />
    </div>
  );
}
