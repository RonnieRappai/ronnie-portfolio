import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { PaperPlaneTilt, CheckCircle, ArrowUpRight } from '@phosphor-icons/react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { SelectionBox } from '../components/NudgePrimitives';
import { CONTACT_INFO, LINKS } from '../data/portfolioData';

export default function ContactPage() {
  const pageRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.cnt-reveal',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }
        );
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.cnt-reveal', { y: 0, opacity: 1 });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-[#111212]">
      <SiteHeader />

      <main className="overflow-x-hidden w-full max-w-full nudge-grid-canvas pt-12 pb-20">
        <div className="mx-auto max-w-[1140px] px-4 md:px-10">
          <div className="cnt-reveal mb-12">
            <span className="font-hand text-[34px] text-[#111212]">
              say hello!
            </span>
            <h1 className="font-display text-[clamp(3rem,8vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.02em] text-[#111212]">
              CONTACT
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Details Sticky Cards */}
            <div className="cnt-reveal lg:col-span-5 grid grid-cols-1 gap-4">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="block bg-[#A4E5F8] p-5 sticky-note-shadow transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-[11px] uppercase text-[#111212]/70">
                  EMAIL
                </p>
                <p className="mt-1 font-editorial text-[18px] font-semibold text-[#111212] flex items-center justify-between">
                  <span>{CONTACT_INFO.email}</span>
                  <ArrowUpRight size={18} weight="bold" />
                </p>
              </a>

              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="block bg-[#F5DDA1] p-5 sticky-note-shadow transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-[11px] uppercase text-[#111212]/70">
                  PHONE / WHATSAPP
                </p>
                <p className="mt-1 font-editorial text-[18px] font-semibold text-[#111212] flex items-center justify-between">
                  <span>{CONTACT_INFO.phone}</span>
                  <ArrowUpRight size={18} weight="bold" />
                </p>
              </a>

              <div className="bg-[#A1DFC5] p-5 sticky-note-shadow">
                <p className="font-mono text-[11px] uppercase text-[#111212]/70">
                  LOCATION
                </p>
                <p className="mt-1 font-editorial text-[18px] font-semibold text-[#111212]">
                  {CONTACT_INFO.location}
                </p>
              </div>

              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="block bg-[#FABED1] p-5 sticky-note-shadow transition-transform hover:-translate-y-0.5"
              >
                <p className="font-mono text-[11px] uppercase text-[#111212]/70">
                  LINKEDIN
                </p>
                <p className="mt-1 font-editorial text-[18px] font-semibold text-[#111212] flex items-center justify-between">
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight size={18} weight="bold" />
                </p>
              </a>
            </div>

            {/* Right Inquiry Form inside Cyan Figma Selection Frame */}
            <div className="cnt-reveal lg:col-span-7">
              <SelectionBox
                color="#36C5F0"
                strokeWidth={2}
                handleFill="#36C5F0"
                handleBorder="#111212"
                handleSize={10}
                tag="PROJECT INQUIRY"
                tagBg="#36C5F0"
                tagText="#111212"
                className="bg-white p-6 md:p-10"
              >
                {sent ? (
                  <div className="py-10 text-center space-y-3">
                    <CheckCircle
                      size={44}
                      weight="fill"
                      className="mx-auto text-[#2FBC81]"
                    />
                    <h2 className="font-editorial text-[26px] font-semibold">
                      Mail draft opened!
                    </h2>
                    <p className="font-editorial text-[15px] text-[#454747]">
                      If your mail client didn&apos;t open automatically, reach me
                      directly at {CONTACT_INFO.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-4 bg-[#111212] px-5 py-2.5 font-mono text-[12px] uppercase text-white"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase text-[#767777] mb-1.5"
                      >
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Doe"
                        className="w-full border border-[#D3D5D9] bg-[#F1F2F3]/50 px-4 py-3 font-editorial text-[15px] text-[#111212] focus:border-[#36C5F0] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase text-[#767777] mb-1.5"
                      >
                        YOUR EMAIL
                      </label>
                      <input
                        id="contact-email"
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                        className="w-full border border-[#D3D5D9] bg-[#F1F2F3]/50 px-4 py-3 font-editorial text-[15px] text-[#111212] focus:border-[#36C5F0] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase text-[#767777] mb-1.5"
                      >
                        PROJECT DETAILS
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Tell me what we are building or auditing..."
                        className="w-full border border-[#D3D5D9] bg-[#F1F2F3]/50 px-4 py-3 font-editorial text-[15px] text-[#111212] focus:border-[#36C5F0] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      data-cursor-invert="true"
                      className="inline-flex items-center gap-2.5 bg-[#111212] px-6 py-3.5 font-mono text-[13px] font-medium uppercase text-white transition-transform hover:scale-[1.02]"
                    >
                      <PaperPlaneTilt size={16} weight="fill" className="text-[#36C5F0]" />
                      <span>SEND MESSAGE</span>
                    </button>
                  </form>
                )}
              </SelectionBox>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
