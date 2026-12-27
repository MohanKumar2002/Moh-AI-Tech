'use client';

import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { ArrowUpRight, CheckCircle2, Copy, CreditCard, QrCode, Smartphone, X } from 'lucide-react';

const UPI_ID = 'mohanmohanmk684@oksbi';
const PAYEE_NAME = 'Moh-AI Tech';

interface CheckoutButtonProps {
  planName: string;
  priceLabel: string;
  inrAmount: number;
  checkoutUrl?: string;
  highlighted?: boolean;
}

export default function CheckoutButton({
  planName,
  priceLabel,
  inrAmount,
  checkoutUrl,
  highlighted = false,
}: CheckoutButtonProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [payMethod, setPayMethod] = useState<'upi' | 'card'>('upi');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [utr, setUtr] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const upiDeepLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${inrAmount}&cu=INR&tn=${encodeURIComponent(`Moh-AI DocFlow ${planName}`)}`;

  useEffect(() => {
    if (!modalOpen || payMethod !== 'upi') return;
    QRCode.toDataURL(upiDeepLink, { width: 200, margin: 1 })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [modalOpen, payMethod, upiDeepLink]);

  const handleClick = () => {
    if (checkoutUrl && checkoutUrl.startsWith('http')) {
      window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setSubmitted(false);
    setModalOpen(true);
  };

  const copyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleUpiConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`Moh-AI DocFlow — UPI Payment Confirmation (${planName})`);
    const body = encodeURIComponent(
      `Hi Moh-AI Tech,\n\nI just paid ₹${inrAmount.toLocaleString('en-IN')} via UPI for the ${planName} plan (${priceLabel}).\n\nUPI Transaction / UTR ID: ${utr}\nWork Email for Workspace Access: ${email}\n\nPlease activate my account.`
    );
    window.location.href = `mailto:info@moh-ai-tech.com?subject=${subject}&body=${body}`;
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`Moh-AI DocFlow — ${planName} (${priceLabel}) Onboarding`);
    const body = encodeURIComponent(
      `Hi Moh-AI Tech team,\n\nWe'd like to get started with the ${planName} plan (${priceLabel}).\n\nCompany: ${company}\nWork Email: ${email}\n\nPlease send the Stripe/card payment link and workspace invite.`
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
          className="fixed inset-0 z-[100] bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 relative text-left max-h-[92vh] overflow-y-auto"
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
              {planName} · {priceLabel} (₹{inrAmount.toLocaleString('en-IN')})
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-4">
              {submitted ? 'Confirmation Sent' : 'Choose Payment Method'}
            </h3>

            {/* Tabs */}
            {!submitted && (
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl mb-5">
                <button
                  type="button"
                  onClick={() => setPayMethod('upi')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    payMethod === 'upi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <QrCode size={14} /> Scan &amp; Pay (UPI)
                </button>
                <button
                  type="button"
                  onClick={() => setPayMethod('card')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    payMethod === 'card' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <CreditCard size={14} /> Global Card / Wire
                </button>
              </div>
            )}

            {submitted ? (
              <div className="space-y-4 py-2">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                  <CheckCircle2 size={20} className="flex-shrink-0 mt-0.5" />
                  <div>
                    Your email client has opened with your {planName} details. We activate workspaces within{' '}
                    <strong>1–4 hours</strong>.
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
            ) : payMethod === 'upi' ? (
              <div className="space-y-4">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col items-center text-center">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`UPI QR Code for ${UPI_ID}`}
                      width={190}
                      height={190}
                      className="rounded-xl border border-slate-200 bg-white p-2 mb-3"
                    />
                  ) : (
                    <div className="w-[190px] h-[190px] rounded-xl border border-slate-200 bg-white flex items-center justify-center text-xs text-slate-400 mb-3">
                      Generating QR...
                    </div>
                  )}
                  <div className="text-xs text-slate-500 mb-1">
                    Scan with GPay, PhonePe, Paytm, or BHIM (₹{inrAmount.toLocaleString('en-IN')})
                  </div>
                  <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5 mt-1">
                    <span className="font-mono text-xs font-bold text-slate-900">{UPI_ID}</span>
                    <button
                      type="button"
                      onClick={copyUpi}
                      className="text-violet-600 hover:text-indigo-700 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Copy size={12} /> {copiedUpi ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <a
                    href={upiDeepLink}
                    className="mt-3 w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-slate-800"
                  >
                    <Smartphone size={14} /> Open UPI App Directly
                  </a>
                </div>

                <form onSubmit={handleUpiConfirm} className="space-y-3 pt-1 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-700">Already paid? Confirm to activate:</div>
                  <input
                    required
                    type="text"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    placeholder="Enter UPI Ref / UTR Number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-violet-600"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email for Workspace Access"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-violet-600"
                  />
                  <button
                    type="submit"
                    className="w-full min-h-[44px] rounded-xl bg-violet-600 text-white font-bold text-sm hover:bg-indigo-600 transition-colors"
                  >
                    Confirm UPI Payment &amp; Activate
                  </button>
                </form>
              </div>
            ) : (
              <form onSubmit={handleCardSubmit} className="space-y-4">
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
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 outline-none text-sm"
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
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-violet-600 outline-none text-sm"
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
