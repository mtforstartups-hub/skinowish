"use client";

import { useId, useState, type FormEvent } from "react";
import { CLINIC, PREFERRED_TIME_SLOTS, buildWhatsAppUrl } from "@/lib/clinic";
import { CONCERNS } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";
import { type AppointmentErrors, validateAppointment } from "@/lib/validation";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

interface AppointmentFormProps {
  initialSelection?: string;
  heading?: string;
  subheading?: string;
  idPrefix?: string;
}

interface SubmissionSuccess {
  referenceId: string;
  whatsappUrl: string;
  summary: {
    fullName: string;
    phone: string;
    interest: string;
    preferredTimeSlot: string;
    preferredDate?: string;
  };
}

export function AppointmentForm({
  initialSelection,
  heading = "Request a consultation",
  subheading = "Share your preferred time window below. Confirm instantly on WhatsApp or call us directly — online email alerts will follow soon.",
}: AppointmentFormProps) {
  const uid = useId();
  const nameId = `${uid}-name`;
  const phoneId = `${uid}-phone`;
  const emailId = `${uid}-email`;
  const interestId = `${uid}-interest`;
  const dateId = `${uid}-date`;
  const slotId = `${uid}-slot`;
  const notesId = `${uid}-notes`;

  const resolvedDefault = (() => {
    if (!initialSelection) return "General Skin Consultation";
    const t = TREATMENTS.find((item) => item.slug === initialSelection);
    if (t) return t.title;
    const c = CONCERNS.find((item) => item.slug === initialSelection);
    if (c) return c.title;
    return initialSelection;
  })();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(resolvedDefault);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<string>(
    PREFERRED_TIME_SLOTS[0]
  );
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const payload = {
      fullName,
      phone,
      email,
      interest,
      preferredDate,
      preferredTimeSlot,
      notes,
    };

    const clientCheck = validateAppointment(payload);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      setFormError(
        "Please review the highlighted fields before sending your request."
      );
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = await response.json();

      if (!response.ok) {
        setErrors(body.errors ?? {});
        setFormError(
          body.message ??
            "Could not process your request. Please check your details or call us directly."
        );
        return;
      }

      setSuccess({
        referenceId: body.referenceId,
        whatsappUrl: body.whatsappUrl,
        summary: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          interest,
          preferredTimeSlot,
          preferredDate: preferredDate || undefined,
        },
      });
    } catch {
      setFormError(
        "We could not reach the server right now. Please tap WhatsApp or call us directly at +91 96349 47666."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setSuccess(null);
    setFullName("");
    setPhone("");
    setEmail("");
    setPreferredDate("");
    setNotes("");
    setErrors({});
    setFormError(null);
  }

  if (success) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-md border border-gold/60 bg-surface p-6 sm:p-8"
      >
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-forest text-surface">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-[1.75rem] font-normal text-forest">
          Your request is ready
        </h3>
        <p className="mt-2 text-[1rem] text-slate">
          Reference{" "}
          <strong className="font-semibold text-forest">
            {success.referenceId}
          </strong>
          . To confirm your slot immediately, send these details to our clinic
          team on WhatsApp or give us a call.
        </p>

        <dl className="mt-6 space-y-2 rounded-md border border-gold/35 bg-ivory p-4 text-[0.95rem]">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-medium text-forest">Patient</dt>
            <dd className="text-slate">{success.summary.fullName}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-medium text-forest">Phone</dt>
            <dd className="text-slate">{success.summary.phone}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-medium text-forest">Interest</dt>
            <dd className="text-slate">{success.summary.interest}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-medium text-forest">Preferred window</dt>
            <dd className="text-slate">{success.summary.preferredTimeSlot}</dd>
          </div>
          {success.summary.preferredDate && (
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="font-medium text-forest">Preferred date</dt>
              <dd className="text-slate">{success.summary.preferredDate}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={success.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Send via WhatsApp ({CLINIC.primaryPhoneDisplay})
          </a>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={CLINIC.primaryPhoneHref}
              className="btn-outline w-full text-[0.95rem]"
            >
              <PhoneIcon className="h-4 w-4" />
              Call {CLINIC.primaryPhoneDisplay}
            </a>
            <a
              href={CLINIC.alternatePhoneHref}
              className="btn-outline w-full text-[0.95rem]"
            >
              <PhoneIcon className="h-4 w-4" />
              Alt {CLINIC.alternatePhoneDisplay}
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="link-editorial mt-6 text-[0.95rem] cursor-pointer"
        >
          Submit another booking request
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-gold/50 bg-surface p-6 sm:p-8 lg:p-9">
      <div className="mb-6">
        <h3 className="font-display text-[1.75rem] font-normal text-forest">
          {heading}
        </h3>
        <p className="mt-2 text-[0.975rem] text-slate">{subheading}</p>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-5 rounded-md border border-crimson bg-ivory px-4 py-3 text-[0.95rem] font-medium text-crimson"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="mb-1.5 block text-[0.95rem] font-medium text-forest"
            >
              Full name <span className="text-crimson">*</span>
            </label>
            <input
              id={nameId}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${nameId}-err` : undefined}
              placeholder="Your name"
              className="min-h-12 w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest placeholder:text-slate/70"
            />
            {errors.fullName && (
              <p
                id={`${nameId}-err`}
                className="mt-1.5 text-[0.875rem] font-medium text-crimson"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={phoneId}
              className="mb-1.5 block text-[0.95rem] font-medium text-forest"
            >
              Phone / WhatsApp <span className="text-crimson">*</span>
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${phoneId}-err` : undefined}
              placeholder="+91 9XXXXXXXXX"
              className="min-h-12 w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest placeholder:text-slate/70"
            />
            {errors.phone && (
              <p
                id={`${phoneId}-err`}
                className="mt-1.5 text-[0.875rem] font-medium text-crimson"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={interestId}
              className="mb-1.5 block text-[0.95rem] font-medium text-forest"
            >
              Treatment or concern <span className="text-crimson">*</span>
            </label>
            <select
              id={interestId}
              name="interest"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              aria-invalid={Boolean(errors.interest)}
              aria-describedby={
                errors.interest ? `${interestId}-err` : undefined
              }
              className="min-h-12 w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest"
            >
              <option value="General Skin Consultation">
                General Skin Consultation
              </option>
              <optgroup label="Treatments">
                {TREATMENTS.map((t) => (
                  <option key={t.slug} value={t.title}>
                    {t.title}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Concerns">
                {CONCERNS.map((c) => (
                  <option key={c.slug} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </optgroup>
            </select>
            {errors.interest && (
              <p
                id={`${interestId}-err`}
                className="mt-1.5 text-[0.875rem] font-medium text-crimson"
              >
                {errors.interest}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={slotId}
              className="mb-1.5 block text-[0.95rem] font-medium text-forest"
            >
              Preferred time window <span className="text-crimson">*</span>
            </label>
            <select
              id={slotId}
              name="preferredTimeSlot"
              value={preferredTimeSlot}
              onChange={(e) => setPreferredTimeSlot(e.target.value)}
              aria-invalid={Boolean(errors.preferredTimeSlot)}
              aria-describedby={
                errors.preferredTimeSlot ? `${slotId}-err` : undefined
              }
              className="min-h-12 w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest"
            >
              {PREFERRED_TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.preferredTimeSlot && (
              <p
                id={`${slotId}-err`}
                className="mt-1.5 text-[0.875rem] font-medium text-crimson"
              >
                {errors.preferredTimeSlot}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={dateId}
              className="mb-1.5 block text-[0.95rem] font-medium text-forest"
            >
              Preferred date <span className="font-normal text-slate">(optional)</span>
            </label>
            <input
              id={dateId}
              name="preferredDate"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={
                errors.preferredDate ? `${dateId}-err` : undefined
              }
              className="min-h-12 w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest"
            />
            {errors.preferredDate && (
              <p
                id={`${dateId}-err`}
                className="mt-1.5 text-[0.875rem] font-medium text-crimson"
              >
                {errors.preferredDate}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={emailId}
              className="mb-1.5 block text-[0.95rem] font-medium text-forest"
            >
              Email <span className="font-normal text-slate">(optional)</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-err` : undefined}
              placeholder="you@example.com"
              className="min-h-12 w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest placeholder:text-slate/70"
            />
            {errors.email && (
              <p
                id={`${emailId}-err`}
                className="mt-1.5 text-[0.875rem] font-medium text-crimson"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={notesId}
            className="mb-1.5 block text-[0.95rem] font-medium text-forest"
          >
            Notes or questions{" "}
            <span className="font-normal text-slate">(optional)</span>
          </label>
          <textarea
            id={notesId}
            name="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? `${notesId}-err` : undefined}
            placeholder="Share any brief details about your skin or hair concern..."
            className="w-full rounded-md border border-forest bg-surface px-3.5 py-2.5 text-[1rem] text-forest placeholder:text-slate/70"
          />
          {errors.notes && (
            <p
              id={`${notesId}-err`}
              className="mt-1.5 text-[0.875rem] font-medium text-crimson"
            >
              {errors.notes}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full disabled:opacity-70"
        >
          {submitting ? "Preparing request..." : "Prepare consultation request"}
        </button>
      </form>

      <div className="mt-6 border-t border-gold/35 pt-5">
        <p className="text-[0.9rem] font-medium text-forest">
          Prefer to book right away?
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="link-editorial inline-flex items-center gap-1.5 text-[0.95rem]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp {CLINIC.primaryPhoneDisplay}
          </a>
          <span aria-hidden="true" className="text-gold">
            &middot;
          </span>
          <a
            href={CLINIC.primaryPhoneHref}
            className="link-editorial inline-flex items-center gap-1.5 text-[0.95rem]"
          >
            <PhoneIcon className="h-4 w-4" />
            Call {CLINIC.primaryPhoneDisplay}
          </a>
          <span aria-hidden="true" className="text-gold">
            &middot;
          </span>
          <a
            href={CLINIC.alternatePhoneHref}
            className="link-editorial inline-flex items-center gap-1.5 text-[0.95rem]"
          >
            Alt {CLINIC.alternatePhoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
