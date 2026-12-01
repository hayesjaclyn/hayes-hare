"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

export function Faq2() {
  return (
    <section id="faq" className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="mb-12 w-full max-w-lg md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">FAQs</h2>
          <p className="text-medium">
            Straight answers about our process, timelines, and the $300 early
            access price.
          </p>
        </div>
        <Accordion type="multiple">
          <AccordionItem value="item-0">
            <AccordionTrigger className="text-medium md:py-5">
              What does the $300 cover?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              The $300 early access price covers a custom-designed website of up to
              8 pages. You provide your text, logos and photos, plus your domain
              and hosting (or we arrange them at extra cost). Pay just a $150 deposit to lock in
              your date—the remaining $150 isn't due until we're finished.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-medium md:py-5">
              How long does a project take?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Most projects take four to six weeks from first conversation to
              launch. We work closely with you to set a timeline that fits your
              target launch date.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-medium md:py-5">
              What pages can I get?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              Up to 8 pages: choose from Home, About, Services, Contact, FAQ,
              Gallery, and more. We'll help you pick the pages that best tell your story
              and guide visitors to action.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-medium md:py-5">
              Do I need to have a website already?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              No. Whether you're starting from scratch or have an existing site,
              we'll build from the ground up or work with what you have. Just
              let us know your current situation.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-medium md:py-5">
              What happens after launch?
            </AccordionTrigger>
            <AccordionContent className="md:pb-6">
              We offer ongoing maintenance, technical SEO, and content
              integration to keep your site running smoothly. You can focus on
              your business while we keep your brand growing.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="mt-12 md:mt-18 lg:mt-20">
          <h4 className="mb-3 text-h4 font-bold md:mb-4">
            Still have questions?
          </h4>
          <p className="text-medium">
            Reach out and we'll get back to you within one business day.
          </p>
          <div className="mt-6 md:mt-8">
            <Button asChild variant="secondary">
<Link href="/contact">Contact</Link>
</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
