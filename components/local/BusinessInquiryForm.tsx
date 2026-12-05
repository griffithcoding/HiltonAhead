'use client'

import { useId, useState } from 'react'
import type { IndustrySlug } from '@/data/localBusinesses'
import { trackLead } from '@/app/lib/analytics'
import { enquiryInterests, forBusiness, type EnquiryInterest } from '@/data/forBusiness'

/** One choice in the category menu: the directory category and its display name. */
export type IndustryOption = { slug: IndustrySlug; label: string }

/** A labelled field. The label is tied to its control through `id`. */
function Field({
  id,
  label,
  required,
  children,
}: {
  id: string
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-coral-deep">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  )
}

const inputBase =
  'w-full rounded-xl border border-ink/25 bg-sand px-4 py-3 text-sm text-ink placeholder:text-ink-soft transition-all duration-200 outline-none focus:border-ocean-deep focus:ring-2 focus:ring-ocean/40'

/**
 * Pricing enquiry form. Posts to `/api/business-inquiry`, which stores the
 * row in `business_inquiries` and emails the owner.
 *
 * `preselectedInterest` ticks one of the interest choices (an offer page
 * passes its own); without it nothing is chosen for the visitor.
 * `source` names the page the form sits on and is reported with the lead.
 * `industryOptions` fills the category menu. The server passes it in, so the
 * directory's guide text is not sent to the browser with this form.
 */
export default function BusinessInquiryForm({
  industryOptions,
  preselectedIndustry,
  preselectedInterest,
  source,
}: {
  industryOptions: ReadonlyArray<IndustryOption>
  preselectedIndustry?: IndustrySlug
  preselectedInterest?: EnquiryInterest
  source?: string
}) {
  const uid = useId()
  const id = (name: string) => `${uid}-${name}`

  const [businessName, setBusinessName] = useState('')
  const [contactName, setContactName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [website, setWebsite] = useState('')
  const [industry, setIndustry] = useState<string>(preselectedIndustry || '')
  const [tierInterest, setTierInterest] = useState<string>(preselectedInterest || '')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (honeypot) return // bot
    if (submitting) return
    setSubmitting(true)
    setError('')

    try {
      const res = await fetch('/api/business-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          contactName,
          email,
          phone,
          website,
          industry,
          tierInterest,
          message,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data.ok) {
        setError(data.error || 'Something went wrong. Please try again or email us directly.')
      } else {
        trackLead(`business_inquiry_form:${source ?? 'unknown'}`, 'business_inquiry')
        setSubmitted(true)
      }
    } catch {
      setError('Connection error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-ocean-deep/25 bg-ocean-light/60 px-8 py-12 text-center"
      >
        <h3 className="display mb-3 text-2xl font-medium text-ink">
          {forBusiness.enquiry.successHeading}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">
          {forBusiness.enquiry.successBody} <strong className="text-ink">{email}</strong>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot — hidden from real users */}
      <input
        type="text"
        name="website_url"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden opacity-0"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id={id('businessName')} label="Business name" required>
          <input
            id={id('businessName')}
            type="text"
            name="businessName"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            required
            maxLength={120}
            autoComplete="organization"
            placeholder="The Salty Dog Cafe"
            className={inputBase}
          />
        </Field>
        <Field id={id('contactName')} label="Your name" required>
          <input
            id={id('contactName')}
            type="text"
            name="contactName"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            required
            maxLength={80}
            autoComplete="name"
            placeholder="Jane Smith"
            className={inputBase}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id={id('email')} label="Email address" required>
          <input
            id={id('email')}
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={160}
            autoComplete="email"
            placeholder="jane@yourbusiness.com"
            className={inputBase}
          />
        </Field>
        <Field id={id('phone')} label="Phone number">
          <input
            id={id('phone')}
            type="tel"
            name="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={30}
            autoComplete="tel"
            placeholder="(843) 555-0100"
            className={inputBase}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id={id('industry')} label="Industry" required>
          <select
            id={id('industry')}
            name="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            required
            className={`${inputBase} cursor-pointer`}
          >
            <option value="">Select an industry…</option>
            {industryOptions.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={id('website')} label="Business website">
          <input
            id={id('website')}
            type="url"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            maxLength={240}
            autoComplete="url"
            placeholder="https://yourbusiness.com"
            className={inputBase}
          />
        </Field>
      </div>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-sm font-semibold text-ink">
          {forBusiness.enquiry.interestLegend}
        </legend>
        <p className="mb-1.5 text-xs leading-relaxed text-ink-soft">{forBusiness.enquiry.hint}</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {enquiryInterests.map(({ value, label }) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all duration-200 ${
                tierInterest === value
                  ? 'border-ocean-deep bg-ocean-light text-ink'
                  : 'border-ink/25 bg-sand text-ink-soft hover:border-ocean-deep/50'
              }`}
            >
              <input
                type="radio"
                name="tierInterest"
                value={value}
                checked={tierInterest === value}
                onChange={() => setTierInterest(value)}
                className="accent-ocean-deep"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id={id('message')} label="Anything else you'd like us to know">
        <textarea
          id={id('message')}
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={1000}
          rows={4}
          placeholder="What you want more of (calls, bookings, event traffic), the months that matter most, questions about any option…"
          className={`${inputBase} resize-none`}
        />
      </Field>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-coral-deep/40 bg-coral/10 px-4 py-3 text-sm text-ink"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-ink py-4 text-sm font-bold uppercase tracking-widest text-sand shadow-md transition-all duration-200 hover:bg-ocean-deep hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Sending…' : `${forBusiness.enquiry.submit} →`}
      </button>

      <p className="text-center text-xs text-ink-soft">{forBusiness.enquiry.note}</p>
    </form>
  )
}
