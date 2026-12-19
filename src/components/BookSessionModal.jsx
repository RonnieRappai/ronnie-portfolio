import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle, X } from '@phosphor-icons/react';
import { RuriPrimaryButton, SelectionBox } from './NudgePrimitives';

export default function BookSessionModal({ open, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sentToEmail, setSentToEmail] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, submitting]);

  if (!open || typeof document === 'undefined') return null;

  const handleClose = () => {
    if (submitting) return;
    setErrorMsg('');
    setSentToEmail('');
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedContent = content.trim();
    if (!trimmedName || !trimmedEmail) return;

    setSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/book-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          content: trimmedContent,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error || 'Unable to send your request right now. Please try again.'
        );
      }

      setSentToEmail(trimmedEmail);
      setName('');
      setEmail('');
      setContent('');
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to send your request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[10050] flex items-center justify-center bg-[#111212]/70 p-4 backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-session-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px]"
      >
        <SelectionBox
          color="#111212"
          strokeWidth={2}
          handleFill="#36C5F0"
          handleBorder="#111212"
          handleSize={14}
          tag="BOOK 1:1 SESSION"
          tagBg="#36C5F0"
          tagText="#111212"
          className="bg-white p-6 sm:p-8 shadow-[8px_8px_0_0_#111212]"
        >
          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            aria-label="Close session booking popup"
            className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center border-2 border-[#111212] bg-white text-[#111212] transition-colors hover:bg-[#111212] hover:text-white disabled:opacity-50 cursor-pointer"
          >
            <X size={16} weight="bold" />
          </button>

          {sentToEmail ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle
                size={46}
                weight="fill"
                className="mx-auto text-[#2FBC81]"
              />
              <h2
                id="book-session-title"
                className="font-editorial text-[26px] sm:text-[30px] font-semibold leading-tight text-[#111212]"
              >
                Session request sent!
              </h2>
              <p className="font-editorial text-[16px] leading-[1.55] text-[#454747]">
                Your 1:1 session message has been delivered to Ronnie. He&apos;ll reply to{' '}
                <span className="font-medium text-[#111212]">{sentToEmail}</span> soon.
              </p>
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center border-2 border-[#111212] bg-white px-5 py-2.5 font-mono text-[12px] font-semibold uppercase text-[#111212] shadow-[3px_3px_0_0_#111212] hover:bg-[#F1F2F3] cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h2
                id="book-session-title"
                className="font-editorial text-[26px] sm:text-[32px] font-medium leading-[1.12] tracking-[-0.02em] text-[#111212] pr-8"
              >
                Book a 1:1 Session
              </h2>
              <p className="mt-2 font-editorial text-[15.5px] text-[#454747]">
                Enter your name and email below, and optionally add what you&apos;d like to discuss.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="border-2 border-[#E01E5A] bg-[#FEF2F5] px-3.5 py-2.5 font-editorial text-[14px] text-[#9E123B]"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="session-name"
                    className="block font-mono text-[11px] font-semibold uppercase text-[#111212] mb-1.5"
                  >
                    NAME <span className="text-[#E01E5A]">*</span>
                  </label>
                  <input
                    id="session-name"
                    type="text"
                    required
                    disabled={submitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full border-2 border-[#111212] bg-[#F8F9FA] px-4 py-2.5 font-editorial text-[16px] text-[#111212] placeholder:text-[#9A9DA6] focus:bg-white focus:border-[#36C5F0] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="session-email"
                    className="block font-mono text-[11px] font-semibold uppercase text-[#111212] mb-1.5"
                  >
                    EMAIL <span className="text-[#E01E5A]">*</span>
                  </label>
                  <input
                    id="session-email"
                    type="email"
                    required
                    disabled={submitting}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full border-2 border-[#111212] bg-[#F8F9FA] px-4 py-2.5 font-editorial text-[16px] text-[#111212] placeholder:text-[#9A9DA6] focus:bg-white focus:border-[#36C5F0] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="session-content"
                    className="block font-mono text-[11px] font-semibold uppercase text-[#111212] mb-1.5"
                  >
                    CONTENT{' '}
                    <span className="font-normal text-[#767777]">(OPTIONAL)</span>
                  </label>
                  <textarea
                    id="session-content"
                    rows={3}
                    disabled={submitting}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="What would you like to discuss during our 1:1 session?"
                    className="w-full border-2 border-[#111212] bg-[#F8F9FA] px-4 py-2.5 font-editorial text-[15.5px] text-[#111212] placeholder:text-[#9A9DA6] focus:bg-white focus:border-[#36C5F0] focus:outline-none resize-y disabled:opacity-60"
                  />
                </div>

                <div className="pt-2">
                  <RuriPrimaryButton
                    type="submit"
                    disabled={submitting}
                    loading={submitting}
                    label={submitting ? 'SENDING' : 'SEND'}
                  />
                </div>
              </form>
            </div>
          )}
        </SelectionBox>
      </div>
    </div>,
    document.body
  );
}
