"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

import { CheckboxField, Field, isEmail } from "@/components/forms/field";
import { FormSuccess } from "@/components/forms/form-success";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LAUNCH_MODE } from "@/components/layout/site-config";
import { sendForm } from "@/lib/formspree";

export const pageOptions = ["Home", "About", "Services", "Contact", "FAQ", "Gallery"];

const initial = {
  name: "",
  business: "",
  email: "",
  website: "",
  fromScratch: false,
  pages: ["Home"],
  notes: "",
  terms: false,
};

/**
 * Early access booking form for /start. Fields follow the sitemap's
 * "Application Form Section": name, business, email, current website (or
 * starting from scratch), desired pages, notes, and agreement to terms.
 */
export function ProjectForm({ responseTime }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // The homepage card sends people here as /start?email=… — carry it over.
  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get("email");
    if (email) setValues((v) => (v.email ? v : { ...v, email }));
  }, []);

  const set = (key) => (event) =>
    setValues((v) => ({ ...v, [key]: event?.target ? event.target.value : event }));

  const togglePage = (page) => (checked) =>
    setValues((v) => ({
      ...v,
      pages: checked ? [...v.pages, page] : v.pages.filter((p) => p !== page),
    }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.business.trim()) next.business = "Please enter your business name.";
    if (!isEmail(values.email)) next.email = "Please enter a valid email address.";
    if (!values.fromScratch && !values.website.trim())
      next.website = "Add your current website, or tick “I'm starting from scratch”.";
    if (!values.pages.length) next.pages = "Choose at least one page.";
    if (!values.terms) next.terms = "Please agree to the project terms to continue.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const target = { pages: "page-Home", terms: "project-terms" }[first] ?? `project-${first}`;
      document.getElementById(target)?.focus();
      return;
    }
    // Deposits are requested by email after review (see "What happens next").
    setSending(true);
    setFailed("");
    const result = await sendForm({
      _subject: `Early access booking: ${values.business.trim()}`,
      form: "Early access booking",
      name: values.name.trim(),
      business: values.business.trim(),
      email: values.email.trim(),
      website: values.fromScratch ? "Starting from scratch" : values.website.trim(),
      pages: values.pages.join(", "),
      notes: values.notes.trim(),
      agreed_to_terms: "Yes",
      _gotcha: honeypot,
    });
    setSending(false);
    if (result.ok) setSent(true);
    else setFailed(result.error || "Unknown error.");
  };

  if (sent) {
    return (
      <FormSuccess
        title="You're on the list"
        action={LAUNCH_MODE ? { label: "Read the terms", href: "/terms" } : { label: "Read the FAQs", href: "/faq" }}
      >
        Thanks, {values.name.trim().split(" ")[0]}. We'll review your project and reply to{" "}
        {values.email} within {responseTime} with next steps and how to pay your $150 deposit to lock in your date.
      </FormSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid w-full grid-cols-1 gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field id="project-name" label="Name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        <Field id="project-business" label="Business name" autoComplete="organization" value={values.business} onChange={set("business")} error={errors.business} />
      </div>
      <Field id="project-email" label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      <div className="grid gap-3">
        <Field
          id="project-website"
          label="Current website"
          type="url"
          inputMode="url"
          placeholder="https://"
          disabled={values.fromScratch}
          value={values.fromScratch ? "" : values.website}
          onChange={set("website")}
          error={values.fromScratch ? undefined : errors.website}
        />
        <CheckboxField id="project-scratch" checked={values.fromScratch} onCheckedChange={set("fromScratch")}>
          I'm starting from scratch
        </CheckboxField>
      </div>

      <fieldset aria-describedby={errors.pages ? "pages-error" : undefined}>
        <legend className="mb-2">Pages you'd like</legend>
        <p className="mb-4 text-small">Pick everything that applies. We'll help you finalize the list.</p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
          {pageOptions.map((page) => (
            <div key={page} className="flex items-center gap-2 text-small">
              <Checkbox
                id={`page-${page}`}
                checked={values.pages.includes(page)}
                onCheckedChange={(c) => togglePage(page)(c === true)}
              />
              <Label htmlFor={`page-${page}`} className="cursor-pointer">
                {page}
              </Label>
            </div>
          ))}
        </div>
        {errors.pages && (
          <p id="pages-error" role="alert" className="mt-2 text-small font-semibold">
            {errors.pages}
          </p>
        )}
      </fieldset>

      <Field
        id="project-notes"
        label="Quick notes"
        optional
        multiline
        hint="Your brand vibe, who you want to reach, or a target launch date."
        placeholder="e.g. Warm and approachable. Launching in spring."
        value={values.notes}
        onChange={set("notes")}
      />
      <CheckboxField id="project-terms" checked={values.terms} onCheckedChange={set("terms")} error={errors.terms}>
        <span>
          I agree to the basic{" "}
          <Link href="/terms" className="underline">
            project terms
          </Link>
        </span>
      </CheckboxField>
      {/* Spam trap: hidden from people, filled in by bots (Formspree drops those). */}
      <Input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />
      {failed && (
        <p role="alert" className="text-small font-semibold">
          Sorry, your booking didn't go through. {failed}
        </p>
      )}
      <div>
        <Button type="submit" variant="gilt" disabled={sending} aria-busy={sending}>
          {sending ? "Sending…" : "Book early access"}
        </Button>
      </div>
    </form>
  );
}
