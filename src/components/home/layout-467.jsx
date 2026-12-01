"use client";

import { Button } from "@/components/ui/button";
import { images } from "@/content/images";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

export function Layout467() {
  return (
    <section className="relative px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 gap-x-12 gap-y-5 md:grid-cols-2 lg:gap-x-20">
          <div>
            <p className="mb-3 font-semibold text-white md:mb-4">Build</p>
            <h2 className="mb-5 text-h2 font-bold text-white md:mb-6">
              Custom UX/UI design and full-stack development
            </h2>
            <p className="mb-6 text-medium text-white md:mb-8">
              We design and build custom websites that bring your brand to life
              online. Our full-stack development ensures your site is fast,
              secure, and ready to convert.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button asChild variant="secondary-alt">
<Link href="/services#web-design">Learn more</Link>
</Button>
              <Button asChild
                variant="link-alt"
                size="link"
                iconRight={<ChevronRight className="text-white" />}
              >
<Link href="/services#development">See details</Link>
</Button>
            </div>
          </div>
          <div className="md:mt-[25rem]">
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
              <div>
                <h6 className="mb-3 text-h6 font-bold text-white md:mb-4">
                  UX/UI design
                </h6>
                <p className="text-white">
                  We craft intuitive interfaces that guide visitors to take
                  action.
                </p>
              </div>
              <div>
                <h6 className="mb-3 text-h6 font-bold text-white md:mb-4">
                  Full-stack dev
                </h6>
                <p className="text-white">
                  We build robust, scalable websites from front to back.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src={images.skyline.src}
          className="absolute inset-0 size-full object-cover"
          alt=""
        />
        <div className="absolute inset-0 bg-pond-darkest/60" />
      </div>
    </section>
  );
}
