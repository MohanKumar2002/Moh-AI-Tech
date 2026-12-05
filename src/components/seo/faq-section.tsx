import React from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  title?: string;
  subtitle?: string;
  items: FaqItem[];
}

/**
 * Renders visible buyer FAQs alongside a Google FAQPage JSON-LD rich-snippet script.
 */
export function FaqSection({
  title = 'Frequently Asked Questions',
  subtitle,
  items,
}: FaqSectionProps) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section style={{ padding: '72px 5%', borderTop: '1px solid var(--border)', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: 'var(--syne)', fontSize: 'clamp(24px, 3.5vw, 34px)', fontWeight: '800', color: 'var(--text)', marginBottom: '10px' }}>
            {title}
          </h2>
          {subtitle && (
            <p style={{ fontSize: '15px', color: 'var(--muted)', maxWidth: '640px', margin: '0 auto' }}>
              {subtitle}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {items.map((item, idx) => (
            <details
              key={idx}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '12px',
                padding: '18px 22px',
                boxShadow: 'var(--shadow)',
              }}
            >
              <summary style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text)', cursor: 'pointer', listStylePosition: 'outside' }}>
                {item.question}
              </summary>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.65, marginTop: '10px' }}>
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
