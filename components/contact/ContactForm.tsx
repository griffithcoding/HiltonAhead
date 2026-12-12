'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import { trackLead } from '@/app/lib/analytics';
import { brand } from '@/data/brand';

const INPUT =
  'w-full border-b border-ink/30 bg-transparent px-1 py-2.5 text-[16px] text-ink outline-none transition focus:border-sunset';
const LABEL = 'text-[13px] font-medium text-ink';

const noopSubscribe = () => () => {};

/**
 * The /contact form: name, email, message. POSTs to /api/leads as type
 * "contact"; the message is emailed to the owner with the sender as
 * reply-to. Reports a generate_lead event to GA once the server accepts it.
 *
 * The fields are read from the form when it is sent, not mirrored in state,
 * so anything typed before the page's scripts load is still sent. Until they
 * load the button is off, so the browser never submits the form by itself
 * (which would put the message in the address bar).
 */
export default function ContactForm() {
  const id = useId();
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const fallback = brand.contact.email
    ? ` Or email ${brand.contact.email}.`
    : '';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const fields = new FormData(e.currentTarget as HTMLFormElement);
    const read = (name: string) => String(fields.get(name) ?? '').trim();
    const fullName = read('fullName');
    const email = read('email');
    const message = read('message');
    const website = read('website');
    if (!email || !message) {
      setError('Please add your email address and a message.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          email,
          fullName: fullName || undefined,
          notes: message,
          website,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError(
          data?.error || `Your message was not sent. Please try again.${fallback}`,
        );
        setSubmitting(false);
        return;
      }
      trackLead('contact_form', 'contact');
      setSentTo(email);
    } catch {
      setError(`Your message was not sent. Please try again.${fallback}`);
      setSubmitting(false);
    }
  }

  if (sentTo) {
    return (
      <div role="status" className="border-l-2 border-sunset bg-cream-deep/40 px-5 py-5">
        <h2 className="display text-[24px] leading-[1.2] text-ink">
          Message sent.
        </h2>
        <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft">
          Thanks. You will get a reply at {sentTo} within one business
          day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      method="post"
      className="flex flex-col gap-6"
      noValidate
    >
      <label htmlFor={`${id}-name`} className="flex flex-col gap-1.5">
        <span className={LABEL}>
          Your name <span className="font-normal text-ink-soft">(optional)</span>
        </span>
        <input
          id={`${id}-name`}
          name="fullName"
          type="text"
          autoComplete="name"
          className={INPUT}
        />
      </label>

      <label htmlFor={`${id}-email`} className="flex flex-col gap-1.5">
        <span className={LABEL}>Email</span>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          className={INPUT}
        />
      </label>

      <label htmlFor={`${id}-message`} className="flex flex-col gap-1.5">
        <span className={LABEL}>Message</span>
        <textarea
          id={`${id}-message`}
          required
          rows={5}
          name="message"
          maxLength={4000}
          className={`${INPUT} resize-y`}
        />
      </label>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-10000px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        }}
      >
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          type="text"
          tabIndex={-1}
          name="website"
          autoComplete="off"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="border-l-2 border-sunset bg-sunset/5 px-3.5 py-2.5 text-[13px] text-sunset"
        >
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!ready || submitting}
        className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-ink px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-sunset disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
