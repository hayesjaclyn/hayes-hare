"use client";

import { ProjectForm } from "@/components/forms/project-form";
import { contactDetails } from "@/components/layout/site-config";
import React from "react";

export function Contact3() {
  return (
    <section id="apply" className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="container">
        <div className="mb-8 w-full max-w-lg md:mb-10 lg:mb-12">
          <p className="mb-3 font-semibold md:mb-4">Apply</p>
          <h2 className="mb-5 text-h2 font-bold md:mb-6">Book early access</h2>
          <p className="text-medium">
            Tell us about your project and we'll get back to you.
          </p>
        </div>
        <div className="w-full max-w-lg">
<ProjectForm responseTime={contactDetails.responseTime} />
</div>
      </div>
    </section>
  );
}
