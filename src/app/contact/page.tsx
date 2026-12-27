import React from 'react';
import type { Metadata } from 'next';
import Footer from '@/components/layout/footer';
import { ContactForm } from '@/components/ContactForm';
import { ShieldCheck, Mail, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Discuss Moh-AI DocFlow or custom AI workflow automation directly with the founder of Moh-AI Tech.',
  alternates: {
    canonical: 'https://moh-ai-tech.com/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 pt-28 sm:pt-32 pb-16">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-2">
            Direct Founder Intake
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 mb-3">
            Request a Custom AI Demo
          </h1>
          <p className="text-base text-slate-600">
            Tell me what manual document or workflow bottleneck you want automated. I reply within 4 business hours.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-start mb-16">
          <div className="md:col-span-7">
            <ContactForm />
          </div>

          <div className="md:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck size={20} className="text-emerald-600" /> How We Work
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>
                  <strong className="text-slate-900 block">Direct Engineering Founder</strong>
                  No middlemen or account managers—you work directly with the builder.
                </li>
                <li>
                  <strong className="text-slate-900 block">NDA &amp; Data Privacy</strong>
                  Private cloud / Docker options so your client data never trains public models.
                </li>
                <li>
                  <strong className="text-slate-900 block">Fast 5–7 Day Delivery</strong>
                  Start with a focused pilot before scaling.
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-violet-600" />
                <div>
                  <div className="text-xs text-slate-500">Email</div>
                  <a href="mailto:info@moh-ai-tech.com" className="text-sm font-bold text-slate-900 hover:underline">
                    info@moh-ai-tech.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-violet-600" />
                <div>
                  <div className="text-xs text-slate-500">Serving</div>
                  <div className="text-sm font-semibold text-slate-900">US · UK · UAE · Singapore · India</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
