import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/layout/footer';
import { BLOG_POSTS } from '@/lib/blog-posts';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Engineering Blog — Industrial AI, Vision Inspection & GST Automation Guides',
  description: 'Technical teardowns, AI vision inspection guides, GST invoice to Tally XML tutorials, and enterprise AI engineering strategies from Moh-AI Tech.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <section className="hero" style={{ padding: '130px 5% 48px', background: 'var(--bg)' }}>
        <div className="inner" style={{ maxWidth: '1100px', margin: '0 auto', padding: 0, textAlign: 'center' }}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-block' }}>THE PLAYBOOK</span>
          <h1 className="hero-h1" style={{ marginBottom: '18px', fontSize: 'clamp(32px, 5vw, 52px)' }}>
            Engineering <span style={{ color: 'var(--accent-l)' }}>Blog & Guides</span>
          </h1>
          <p className="lead" style={{ maxWidth: '640px', margin: '0 auto', color: 'var(--muted)' }}>
            Practical teardowns on industrial machine vision, GST invoice automation, and custom AI agents built from Tamil Nadu.
          </p>
        </div>
      </section>

      <section style={{ padding: '32px 5% 96px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: '28px' }}>
            {BLOG_POSTS.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} style={{ textDecoration: 'none' }}>
                <article
                  className="sol-card"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '14px',
                    padding: '28px',
                    boxShadow: 'var(--shadow)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '12px', color: 'var(--muted)' }}>
                    <span style={{ background: 'var(--bg2)', border: '1px solid var(--border)', padding: '4px 10px', borderRadius: '6px', color: 'var(--text)', fontWeight: '600' }}>
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--syne)', fontSize: '20px', fontWeight: '700', lineHeight: 1.3, color: 'var(--text)', marginBottom: '12px' }}>
                    {post.title}
                  </h2>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '24px', flexGrow: 1 }}>
                    {post.excerpt}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: 'var(--muted)' }}>
                    <span>{post.date}</span>
                    <span style={{ color: 'var(--accent-l)', fontWeight: '700' }}>Read Guide →</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
