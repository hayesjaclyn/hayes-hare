"use client";

import Link from "next/link";
import React, { useState } from "react";

import { CheckboxField, Field, isEmail } from "@/components/forms/field";
import { FormSuccess } from "@/components/forms/form-success";
import { Button } from "@/components/ui/button";

const initial = { name: "", email: "", business: "", message: "", consent: false };

/** General enquiries form for /contact. */
export function ContactForm({ responseTime }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (key) => (event) =>
    setValues((v) => ({ ...v, [key]: event?.target ? event.target.value : event }));

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!isEmail(values.email)) next.email = "Please enter a valid email address.";
    if (!values.message.trim()) next.message = "Please tell us how we can help.";
    if (!values.consent) next.consent = "Please agree so we can reply to you.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0] === "consent" ? "contact-consent" : `contact-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    // TODO: send to your form backend or email service.
    console.log("contact", values);
    setSent(true);
  };

  if (sent) {
    return (
      <FormSuccess title="Thanks, message received" action={{ label: "See our work", href: "/work" }}>
        We'll get back to you at {values.email} within {responseTime}.
      </FormSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid w-full grid-cols-1 gap-6">
      <Field id="contact-name" label="Name" autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <Field id="contact-email" label="Email" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      <Field id="contact-business" label="Business name" optional autoComplete="organization" value={values.business} onChange={set("business")} />
      <Field
        id="contact-message"
        label="Message"
        multiline
        placeholder="Type your message..."
        value={values.message}
        onChange={set("message")}
        error={errors.message}
      />
      <CheckboxField id="contact-consent" checked={values.consent} onCheckedChange={set("consent")} error={errors.consent}>
        <span>
          I agree to the{" "}
          <Link href="/privacy" className="underline">
            privacy policy
          </Link>
        </span>
      </CheckboxField>
      <div>
        <Button type="submit">Send message</Button>
      </div>
    </form>
  );
}
