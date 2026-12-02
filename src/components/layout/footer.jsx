import Link from "next/link";
import React from "react";

import { NewsletterForm } from "@/components/layout/newsletter-form";
import { LAUNCH_MODE, footerNav, launchNav, logo, siteName } from "@/components/layout/site-config";

function FooterLink({ link }) {
  // Destination not set yet (see site-config) — show the label without a dead link.
  if (!link.href) {
    return <span className="flex items-center gap-3">{link.label}</span>;
  }
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3"
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className="flex items-center gap-3">
      {link.label}
    </Link>
  );
}

/** Launch mode: logo, Terms and conditions, copyright. */
function LaunchFooter({ year }) {
  return (
    <footer className="px-[5%] py-12 md:py-16 scheme-2">
      <div className="container flex flex-col items-start gap-6 text-small sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" aria-label={`${logo.alt} — home`}>
          <img
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="logo-badge h-24 w-auto"
          />
        </Link>
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-8">
          {launchNav.map((item) => (
            <Link key={item.href} href={item.href} className="underline underline-offset-4">
              {item.label}
            </Link>
          ))}
          <Link href="/terms" className="underline underline-offset-4">
            Terms and conditions
          </Link>
          <p>
            © {year} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  if (LAUNCH_MODE) return <LaunchFooter year={year} />;

  return (
    <footer className="px-[5%] py-12 md:py-18 lg:py-20 scheme-2">
      <div className="container">
        <div className="lg:flex lg:items-start lg:justify-between">
          <div className="mb-6 lg:mb-0">
            <h2 className="text-medium font-semibold">Join our newsletter</h2>
            <p>Get branding and web insights from {siteName}.</p>
          </div>
          <div className="max-w-md lg:min-w-[25rem]">
            <NewsletterForm />
            <p className="text-tiny">
              By subscribing you agree to our{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
        <div className="py-12 md:py-18 lg:py-20">
          <div className="h-px w-full bg-scheme-border" />
        </div>
        <nav
          aria-label="Footer"
          className="mb-12 grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:grid-cols-3 md:mb-18 md:gap-y-12 lg:mb-20 lg:grid-cols-6"
        >
          {footerNav.map((column) => (
            <div
              key={column.title}
              className="flex flex-col items-start justify-start"
            >
              <h2 className="mb-2 font-semibold">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label} className="text-small py-2">
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="h-px w-full bg-scheme-border" />
        <div className="text-small flex flex-col items-start pt-6 pb-4 sm:flex-row sm:items-center sm:justify-between md:pt-8 md:pb-0">
          <Link href="/" className="mb-6 sm:mb-0" aria-label={`${logo.alt} — home`}>
            <img
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="logo-badge h-24 w-auto"
            />
          </Link>
          <p className="text-small">
            © {year} {siteName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
