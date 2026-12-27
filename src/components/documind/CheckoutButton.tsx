'use client';

import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';

interface CheckoutButtonProps {
  planName: string;
  priceLabel: string;
  checkoutUrl?: string;
  highlighted?: boolean;
}

export default function CheckoutButton({
  planName,
  priceLabel,
  checkoutUrl,
  highlighted = false,
}: CheckoutButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClick = () => {
    if (checkoutUrl && checkoutUrl.startsWith('http')) {
      window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalOpen(true);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`DocuMind AI — ${planName} (${priceLabel}) Onboarding`);
    const body = encodeURIComponent(
      `Hi Moh-AI Tech team,\n\nWe'd like to get started with the ${planName} plan (${priceLabel}).\n\nCompany: ${company}\nWork Email: ${email}\n\nPlease send the payment link / onboarding details.`
    );
    window.location.href = `mailto:info@moh-ai-tech.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`w-full min-h-[48px] px-6 rounded-full font-bold text-sm transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
          highlighted
            ? 'bg-violet-600 text-white hover:bg-indigo-600 shadow-lg shadow-violet-600/25'
            : 'bg-slate-900 text-white hover:bg-slate-800'
        }`}
      >
        Get {planName} <ArrowUpRight size={16} />
      </button>

      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl p-7 max-w-md w-full shadow-2xl border border-slate-200 relative text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              aria-label="Close checkout dialog"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X size={18} />
            </button>

            <div className="text-xs font-bold uppercase tracking-wider text-violet-600 mb-1">
              {planName} · {priceLabel}
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">
              {submitted ? 'Onboarding Request Ready' : 'Complete Your Setup'}
            </h3>

            {submitted ? (
              <div className="space-y-4 py-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                  <CheckCircle2 size={20} className="flex-shrink-0 mt-0.5" />
                  <div>
                    Your email client has opened with your {planName} details. We respond within{' '}
                    <strong>4 business hours</strong> with your Stripe/invoice link.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-full min-h-[44px] rounded-xl bg-slate-900 text-white font-semibold text-sm"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4 mt-4">
                <p className="text-sm text-slate-600">
                  Enter your work email and we will send your secure Stripe/card payment link and workspace invite.
                </p>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Company Name
                  </label>
                  <input
                    required
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Logistics LLC"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Work Email
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@acmelogistics.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 focus:ring-2 focus:ring-violet-600/20 outline-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-xl bg-violet-600 text-white font-bold text-sm hover:bg-indigo-600 transition-colors"
                >
                  Request Payment Link &amp; Onboarding
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
