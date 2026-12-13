"use client";

import { FormEvent, useState } from "react";
import { contactFormCopy } from "@/lib/page-copy";
import { CONTACT_EMAIL, practices } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const organization = String(data.get("organization") || "").trim();
    const division = String(data.get("division") || "").trim();
    const message = String(data.get("message") || "").trim();

    const next: Errors = {};
    if (!name) next.name = contactFormCopy.nameError;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = contactFormCopy.emailError;
    }
    if (!message) next.message = contactFormCopy.messageError;

    if (Object.keys(next).length > 0) {
      event.preventDefault();
      setErrors(next);
      setSent(false);
      return;
    }

    event.preventDefault();
    setErrors({});
    const subject = `Micap inquiry — ${division || "General"}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organization: ${organization}` : null,
      `Division: ${division || contactFormCopy.unsure}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form
      action={`mailto:${CONTACT_EMAIL}`}
      method="post"
      encType="text/plain"
      onSubmit={onSubmit}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label={contactFormCopy.name}
          name="name"
          autoComplete="name"
          required
          error={errors.name}
        />
        <Field
          id="email"
          label={contactFormCopy.email}
          name="email"
          type="email"
          autoComplete="email"
          required
          error={errors.email}
        />
      </div>
      <Field
        id="organization"
        label={contactFormCopy.organization}
        name="organization"
        autoComplete="organization"
        optional
      />
      <div>
        <label htmlFor="division" className="text-sm font-medium text-ink">
          {contactFormCopy.division}
        </label>
        <select
          id="division"
          name="division"
          defaultValue={contactFormCopy.unsure}
          className="mt-2 w-full min-h-12 border border-line bg-panel px-3 text-base text-ink"
        >
          <option>{contactFormCopy.unsure}</option>
          {practices.map((practice) => (
            <option key={practice.slug}>{practice.nav}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          {contactFormCopy.deciding}
          <span className="text-brass"> *</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-2 w-full border border-line bg-panel px-3 py-3 text-base leading-relaxed text-ink"
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm text-danger">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center bg-ink px-5 text-sm font-semibold text-cream hover:bg-ink/90"
        >
          {contactFormCopy.submit}
        </button>
        <p className="text-sm text-faint">
          {contactFormCopy.hint}
        </p>
      </div>
      {Object.keys(errors).length > 0 ? (
        <p role="alert" className="text-sm text-danger">
          {contactFormCopy.formError}
        </p>
      ) : null}
      {sent ? (
        <p role="status" className="text-sm text-muted">
          {contactFormCopy.sentBefore}{" "}
          <a className="font-medium text-brass" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  name,
  type = "text",
  autoComplete,
  required,
  optional,
  error,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required ? <span className="text-brass"> *</span> : null}
        {optional ? <span className="text-faint"> (optional)</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 w-full min-h-12 border border-line bg-panel px-3 text-base text-ink"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
