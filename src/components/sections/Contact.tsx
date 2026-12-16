import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import { useClipboard } from '../../hooks/useClipboard';

const INQUIRY_TOPICS = [
  'Frontend Role',
  'Contract Project',
  'Technical Collaboration',
  'General Inquiry',
] as const;

type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

interface PreparedDraft {
  subject: string;
  body: string;
  mailtoUrl: string;
}

interface ContactProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Contact({ onCopyEmail, emailCopied }: ContactProps) {
  const [topic, setTopic] = useState<InquiryTopic>(INQUIRY_TOPICS[0]);
  const [preparedDraft, setPreparedDraft] = useState<PreparedDraft | null>(null);
  const { copied: draftCopied, copy: copyDraftText } = useClipboard(2500);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>();

  const onSubmit = (data: ContactFormValues) => {
    const subject = `[${topic}] ${data.name} (Portfolio Inquiry)`;
    const body = `Hi Garland,\n\n${data.message}\n\n---\nName: ${data.name}\nEmail: ${data.email}\nTopic: ${topic}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPreparedDraft({ subject, body, mailtoUrl });
    window.location.href = mailtoUrl;
    reset();
  };

  const handleCopyDraft = () => {
    if (!preparedDraft) return;
    void copyDraftText(
      `To: ${PROFILE.email}\nSubject: ${preparedDraft.subject}\n\n${preparedDraft.body}`
    );
  };

  return (
    <section id="contact" className="border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left column: Direct contact ledger */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
              <span className="text-accent">04</span> / Contact
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.08]">
              Let&apos;s build something{' '}
              <span className="font-serif italic font-normal">worth shipping</span>.
            </h2>

            <p className="mt-4 text-base text-muted leading-relaxed">
              Currently open to frontend engineering roles, product teams, and
              selected contract builds. Reach out directly. I reply within 24 hours.
            </p>

            <div className="mt-8 border-t border-hairline divide-y divide-hairline">
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FiMail className="w-4 h-4 text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-ink hover:text-accent transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-hairline bg-surface font-mono text-[11px] text-muted hover:text-ink hover:border-ink transition-colors shrink-0"
                >
                  {emailCopied ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Phone
                  </div>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="py-4 flex items-center gap-3">
                <FiMapPin className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                    Location
                  </div>
                  <div className="text-sm font-medium text-ink">
                    {PROFILE.location} · Available Remote Worldwide
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-hairline bg-surface text-xs font-medium text-ink hover:border-ink transition-colors"
              >
                <FiGithub className="w-4 h-4" />
                <span>GitHub</span>
                <FiArrowUpRight className="w-3.5 h-3.5 text-subtle" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-hairline bg-surface text-xs font-medium text-ink hover:border-ink transition-colors"
              >
                <FiLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <FiArrowUpRight className="w-3.5 h-3.5 text-subtle" />
              </a>
              <a
                href={PROFILE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-hairline bg-surface text-xs font-medium text-ink hover:border-ink transition-colors"
              >
                <FiFileText className="w-4 h-4" />
                <span>Resume</span>
                <FiArrowUpRight className="w-3.5 h-3.5 text-subtle" />
              </a>
            </div>
          </div>

          {/* Right column: Honest direct email composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="rounded-xl border border-hairline bg-surface p-6 sm:p-8 shadow-editorial space-y-6"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-subtle mb-2.5">
                  Inquiry Type
                </div>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                        topic === item
                          ? 'bg-ink text-paper border-ink'
                          : 'bg-paper text-muted border-hairline hover:border-ink/40 hover:text-ink'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Alex Rivera"
                    {...register('name', { required: 'Please enter your name' })}
                    className="w-full h-11 px-3.5 rounded-lg bg-paper border border-hairline text-sm text-ink placeholder:text-subtle focus:border-ink focus:bg-white outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-accent">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="alex@company.com"
                    {...register('email', {
                      required: 'Please enter your email',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address',
                      },
                    })}
                    className="w-full h-11 px-3.5 rounded-lg bg-paper border border-hairline text-sm text-ink placeholder:text-subtle focus:border-ink focus:bg-white outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-accent">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share the role, team, project scope, or timeline..."
                  {...register('message', {
                    required: 'Please include a short message',
                    minLength: {
                      value: 10,
                      message: 'Please write at least a few words',
                    },
                  })}
                  className="w-full p-3.5 rounded-lg bg-paper border border-hairline text-sm text-ink placeholder:text-subtle focus:border-ink focus:bg-white outline-none transition-colors resize-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-accent">{errors.message.message}</p>
                )}
              </div>

              {preparedDraft && (
                <div className="rounded-lg border border-emerald-700/25 bg-emerald-50/70 p-4 text-xs sm:text-sm text-ink">
                  <div className="font-medium text-emerald-900">
                    Email draft opened in your mail client.
                  </div>
                  <p className="mt-1 text-muted text-xs">
                    Using webmail without a default handler? Copy the formatted
                    message below or reopen the draft.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-ink text-paper text-xs font-medium hover:bg-accent transition-colors"
                    >
                      {draftCopied ? (
                        <>
                          <FiCheck className="w-3.5 h-3.5" />
                          <span>Draft copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy className="w-3.5 h-3.5" />
                          <span>Copy formatted message</span>
                        </>
                      )}
                    </button>
                    <a
                      href={preparedDraft.mailtoUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-hairline bg-surface text-xs font-medium text-ink hover:border-ink transition-colors"
                    >
                      <span>Open mail app again</span>
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-subtle">
                  Opens your mail client pre-addressed to {PROFILE.email}
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors shrink-0"
                >
                  <span>Compose Email</span>
                  <FiSend className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
