import React from "react";
import { Header113 } from "@/components/home/header-113";
import { Cta40 } from "@/components/home/cta-40";
import { Layout504 } from "@/components/home/layout-504";
import { Layout467 } from "@/components/home/layout-467";
import { Layout504_1 } from "@/components/home/layout-504_1";
import { Layout375 } from "@/components/home/layout-375";
import { Portfolio14 } from "@/components/home/portfolio-14";
import { Testimonial17 } from "@/components/home/testimonial-17";
import { Logo4 } from "@/components/home/logo-04";
import { Logo6 } from "@/components/home/logo-06";
import { Contact3 } from "@/components/home/contact-03";
import { Faq2 } from "@/components/home/faq-02";
import { Cta13 } from "@/components/home/cta-13";
import { LAUNCH_MODE } from "@/components/layout/site-config";

export const metadata = {
  title: { absolute: "Hayes & Hare — Branding & Web" },
  description:
    "Hayes & Hare builds brands that work: strategy, identity, design and development that turn your vision into a market-ready presence. Early access from $300.",
};

// Navbar and Footer come from src/app/layout.js — don't add them here.
export default function HomePage() {
  // Early access launch: hero + early access card only (see site-config).
  if (LAUNCH_MODE) {
    return (
      <>
        <Header113 />
        <Cta40 />
      </>
    );
  }
  return (
    <>
      <Header113 />
      <Cta40 />
      <Layout504 />
      <Layout467 />
      <Layout504_1 />
      <Layout375 />
      <Portfolio14 />
      <Testimonial17 />
      <Logo4 />
      <Logo6 />
      <Contact3 />
      <Faq2 />
      <Cta13 />
    </>
  );
}
