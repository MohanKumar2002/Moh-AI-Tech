'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, ArrowLeft } from 'lucide-react';
import CheckoutButton from '@/components/documind/CheckoutButton';

const PLANS = [
  {
    name: 'Starter',
    price: '$99',
    period: '/ month',
    description: 'For lean founders & ops teams automating weekly PDFs and spreadsheets.',
    checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_STARTER_URL,
    highlighted: false,
    features: [
      'Up to 1,000 pages / month',
      'PDF, Word, CSV & Excel ingestion',
      'Cited RAG Q&A + JSON/CSV export',
      '2 team seats included',
      'Zero third-party model training',
    ],
  },
  {
    name: 'Business',
    price: '$499',
    period: '/ month',
    description: 'For growing US/UK/UAE teams replacing manual AP, legal & ops data entry.',
    checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_BUSINESS_URL,
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Up to 10,000 pages / month',
      'Custom extraction schemas (Invoices, POs, Contracts)',
      'Webhook sync to Xero, QuickBooks, HubSpot or Notion',
      '10 team seats + priority support',
      'Human-in-the-loop confidence flagging',
    ],
  },
  {
    name: 'Done-For-You',
    price: '$1,200',
    period: '/ month',
    description: 'Full AI workflow engineering + private cloud deployment in 5 business days.',
    checkoutUrl: process.env.NEXT_PUBLIC_STRIPE_CUSTOM_URL,
    highlighted: false,
    features: [
      'Unlimited workspaces & custom pipelines',
      'Private VPC / self-hosted Docker deployment',
      'Dedicated AI engineer for integrations',
      'Custom SLA & GDPR/CCPA data controls',
      'Weekly optimization & reporting',
    ],
  },
];

export default function DocuMindPricing() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 font-sans antialiased pt-28 pb-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/documind"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={15} /> Back to DocuMind AI
          </Link>
          <Link
            href="/documind/dashboard"
            className="min-h-[40px] px-4 rounded-full bg-slate-900 text-white text-sm font-semibold inline-flex items-center"
          >
            Open Workspace
          </Link>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-3">
            Transparent B2B Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 mb-4">
            Save 15–20% of your team&apos;s week. Cancel anytime.
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            No $18,000/yr enterprise lock-in. Start self-serve or let our engineers build your custom document pipeline.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                plan.highlighted
                  ? 'bg-slate-900 text-white border-2 border-violet-500 shadow-2xl shadow-violet-600/15'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-bold">{plan.name}</h2>
                  {plan.badge && (
                    <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/40 text-xs font-bold text-indigo-200">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mb-3">
                  <span className="text-4xl sm:text-5xl font-black">{plan.price}</span>
                  <span className={`text-sm ${plan.highlighted ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.period}
                  </span>
                </div>

                <p className={`text-sm mb-8 leading-relaxed ${plan.highlighted ? 'text-slate-300' : 'text-slate-600'}`}>
                  {plan.description}
                </p>

                <ul className="space-y-3.5 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        size={18}
                        className={`flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? 'text-indigo-400' : 'text-emerald-600'
                        }`}
                      />
                      <span className={plan.highlighted ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <CheckoutButton
                planName={plan.name}
                priceLabel={`${plan.price}${plan.period}`}
                checkoutUrl={plan.checkoutUrl}
                highlighted={plan.highlighted}
              />
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-3xl mx-auto rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <ShieldCheck size={22} className="text-emerald-600 flex-shrink-0" />
            <span>
              <strong>Need a custom 1-minute demo first?</strong> Email{' '}
              <a href="mailto:info@moh-ai-tech.com" className="text-violet-600 font-semibold underline">
                info@moh-ai-tech.com
              </a>{' '}
              with 1 sample PDF and we&apos;ll send back the extracted JSON/Excel.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
