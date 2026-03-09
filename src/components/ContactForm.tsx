"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/src/content";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validate = () => {
    const nextErrors: Partial<FormValues> = {};

    if (!values.name.trim()) nextErrors.name = siteConfig.contact.form.validation.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = siteConfig.contact.form.validation.email;
    if (!/^\d{10,15}$/.test(values.phone.replace(/\s+/g, ""))) nextErrors.phone = siteConfig.contact.form.validation.phone;
    if (values.message.trim().length < 10) nextErrors.message = siteConfig.contact.form.validation.message;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      setStatus("error");
      return;
    }

    try {
      setStatus("loading");
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      setValues(initialValues);
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="surface space-y-5 p-6 sm:p-8">
      <h2 className="text-xl font-semibold [font-family:var(--font-heading)]">{siteConfig.contact.form.title}</h2>

      <div className="space-y-1">
        <label htmlFor="name" className="text-sm text-brand-gray">
          {siteConfig.contact.form.fields.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
          placeholder={siteConfig.contact.form.placeholders.name}
          className="focus-ring w-full rounded-lg border border-brand-border bg-black px-4 py-3 text-sm"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="text-xs text-red-300">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <label htmlFor="email" className="text-sm text-brand-gray">
          {siteConfig.contact.form.fields.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={values.email}
          onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
          placeholder={siteConfig.contact.form.placeholders.email}
          className="focus-ring w-full rounded-lg border border-brand-border bg-black px-4 py-3 text-sm"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <p id="email-error" className="text-xs text-red-300">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <label htmlFor="phone" className="text-sm text-brand-gray">
          {siteConfig.contact.form.fields.phone}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
          placeholder={siteConfig.contact.form.placeholders.phone}
          className="focus-ring w-full rounded-lg border border-brand-border bg-black px-4 py-3 text-sm"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone ? (
          <p id="phone-error" className="text-xs text-red-300">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <label htmlFor="message" className="text-sm text-brand-gray">
          {siteConfig.contact.form.fields.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
          placeholder={siteConfig.contact.form.placeholders.message}
          className="focus-ring w-full rounded-lg border border-brand-border bg-black px-4 py-3 text-sm"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="text-xs text-red-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="focus-ring inline-flex items-center justify-center rounded-full bg-brand-white px-5 py-3 text-sm font-semibold text-brand-black transition hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? siteConfig.contact.form.sending : siteConfig.contact.form.submit}
      </button>

      {status === "success" ? <p className="text-sm text-green-300">{siteConfig.contact.form.success}</p> : null}
      {status === "error" && Object.keys(errors).length === 0 ? (
        <p className="text-sm text-red-300">{siteConfig.contact.form.error}</p>
      ) : null}
    </form>
  );
}