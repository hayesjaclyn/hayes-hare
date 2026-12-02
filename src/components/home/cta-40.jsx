"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { images } from "@/content/images";
import React, { useState } from "react";
import { isEmail } from "@/components/forms/field";
import { formspreeEndpoint, sendForm } from "@/lib/formspree";

export function Cta40() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [joined, setJoined] = useState("");

  // Signs up right here: the email goes to Formspree and the card thanks them.
  // Booking (/start) is offered afterwards but never forced. Without
  // JavaScript the form posts straight to Formspree instead.
  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = email.trim();
    if (!isEmail(value)) {
      setError("Please enter a valid email address.");
      document.getElementById("early-access-email")?.focus();
      return;
    }
    setError("");
    setSending(true);
    const result = await sendForm({ _subject: "Early access sign-up", form: "Early access sign-up", email: value });
    setSending(false);
    if (result.ok) setJoined(value);
    else setError(`Sorry, that didn't go through. ${result.error || "Please try again in a moment."}`);
  };

  return (
    <section id="early-access" className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <Card className="grid auto-cols-fr grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h2 className="mb-5 text-h2 font-bold md:mb-6">
              Get early access now
            </h2>
            <p className="text-regular">
              Secure your spot for $300. Pay just a $150 deposit today to lock in
              your date—the remaining $150 isn't due until we're finished!
            </p>
            <div className="mt-6 w-full max-w-sm md:mt-8">
              {joined ? (
                <div role="status" aria-live="polite">
                  <p className="mb-2 text-h5 font-bold">You're on the list</p>
                  <p className="text-regular">
                    Thanks! We'll email {joined} with your early access details.
                  </p>
                  <p className="mt-4 text-small">
                    Ready to lock in a date now?{" "}
                    <Link
                      href={`/start?email=${encodeURIComponent(joined)}`}
                      className="font-semibold underline decoration-gilt-dark underline-offset-4"
                    >
                      Book your spot
                    </Link>
                  </p>
                </div>
              ) : (
                <>
                <form action={formspreeEndpoint} method="POST" noValidate onSubmit={handleSubmit} className="mb-4 grid w-full max-w-sm grid-cols-1 gap-y-3 sm:grid-cols-[1fr_max-content] sm:gap-4">
                  <label htmlFor="early-access-email" className="sr-only">Email</label>
                  <Input
                    id="early-access-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "early-access-error" : undefined}
                  />
                  <Button
                    type="submit"
                    variant="gilt"
                    size="sm"
                    className="items-center justify-center"
                    disabled={sending}
                    aria-busy={sending}
                  >
                    {sending ? "Sending…" : "Sign up"}
                  </Button>
                </form>
                {error && (
                  <p id="early-access-error" role="alert" className="mb-3 text-small font-semibold">
                    {error}
                  </p>
                )}
                <p className="text-tiny">
                  By clicking Sign Up you agree to our{" "}
                  <Link href="/terms" className="underline">
                    Terms and Conditions
                  </Link>
                  .
                </p>
                </>
              )}
            </div>
          </div>
          {/* Transparent illustration: shown whole (contain), floating on the card.
              Left column on desktop (lg:order-first) so the swallow flies toward the text;
              below the form on phones so the sign-up stays first. */}
          <div className="flex items-center justify-center px-8 pb-8 md:px-12 md:pb-12 lg:order-first lg:py-12 lg:pr-0">
            <img
              src={images.swallow.src}
              srcSet={images.swallow.srcSet}
              sizes="(min-width: 992px) 40vw, 80vw"
              width={images.swallow.width}
              height={images.swallow.height}
              loading="lazy"
              alt={images.swallow.alt}
              className="h-auto w-full max-w-sm object-contain lg:max-w-md"
            />
          </div>
        </Card>
      </div>
    </section>
  );
}
