'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, ArrowLeft, HelpCircle } from 'lucide-react';
import CheckoutButton from '@/components/documind/CheckoutButton';

const PLANS = [
  {
    name: 'Starter',
    price: '$99',
    inrAmount: 8499,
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
    inrAmount: 42499,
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
    inrAmount: 99999,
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

const FAQS = [
  {
    q: 'Can I test Moh-AI DocFlow for free before paying?',
    a: 'Yes. Open the Workspace to run the 1-Click Sample Invoice demo, or verify your own Gemini/OpenAI API key for unlimited free extraction.',
  },
  {
    q: 'How do Indian & international payments work?',
    a: 'Indian customers can scan & pay instantly via UPI (GPay, PhonePe, Paytm). US, UK & UAE teams can pay via Stripe card link or wire invoice.',
  },
  {
    q: 'Do you train AI models on our confidential PDFs?',
    a: 'Never. In BYOK mode, files go straight to your own API key. In Business & Done-For-You plans, we deploy zero-retention or private VPC instances.',
  },
  {
    q: 'How fast is Done-For-You onboarding?',
    a: 'Your custom extraction schema and Xero/QuickBooks/ERP webhook pipeline is live within 5–7 business days.',
  },
];

export default function DocuMindPricing() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 font-sans antialiased pt-8 pb-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex items-center justify-between">
          <Link
            href="/documind"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={15} /> Back to Moh-AI DocFlow
          </Link>
          <Link
            href="/documind/dashboard"
            className="min-h-[40px] px-5 rounded-full bg-slate-900 text-white text-sm font-semibold inline-flex items-center"
          >
            Open Workspace
          </Link>
        </div>

        <div className="text-center max-w-3xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-3">
            Transparent B2B Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 mb-4">
            Save 15–20% of your team&apos;s week. Cancel anytime.
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            No $18,000/yr enterprise lock-in. Pay via instant UPI QR (India) or global card/invoice (US/UK/UAE).
          </p>
        </div>

        {/* Pricing Cards */}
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

                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-4xl sm:text-5xl font-black">{plan.price}</span>
                  <span className={`text-sm ${plan.highlighted ? 'text-slate-300' : 'text-slate-500'}`}>
                    {plan.period}
                  </span>
                </div>
                <div className={`text-xs font-medium mb-4 ${plan.highlighted ? 'text-indigo-300' : 'text-slate-500'}`}>
                  or ₹{plan.inrAmount.toLocaleString('en-IN')}/mo via UPI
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
                inrAmount={plan.inrAmount}
                checkoutUrl={plan.checkoutUrl}
                highlighted={plan.highlighted}
              />
            </div>
          ))}
        </div>

        {/* Comparison & Trust */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">Compare vs. Legacy Enterprise IDP</h2>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Save up to 75% annually
            </span>
          </div>
          <div className="divide-y divide-slate-100 text-sm">
            {[
              ['Annual Commitment', 'Rossum / ABBYY: $18,000/yr locked', 'Moh-AI DocFlow: Month-to-month, cancel anytime'],
              ['Setup Time', '6–12 weeks template configuration', '5 minutes (BYOK) or 5 days (Done-For-You)'],
              ['Payment Options', 'Enterprise wire only', 'Instant UPI QR (India) + Stripe / Card (Global)'],
            ].map(([feature, legacy, documind]) => (
              <div key={feature} className="grid md:grid-cols-3 px-6 py-4 gap-2">
                <div className="font-bold text-slate-900">{feature}</div>
                <div className="text-slate-500">{legacy}</div>
                <div className="font-semibold text-violet-700">{documind}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <HelpCircle size={22} className="text-violet-600" /> Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {FAQS.map((item) => (
              <div key={item.q} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-2 text-sm">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Demo Callout */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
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
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold flex-shrink-0"
          >
            Book Custom Build
          </Link>
        </div>
      </div>
    </div>
  );
}
