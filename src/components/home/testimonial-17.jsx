"use client";

import { Card } from "@/components/ui/card";
import { images } from "@/content/images";
import React from "react";
import { StarFull } from "relume-icons";

export function Testimonial17() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-2">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-h2 font-bold md:mb-6">Testimonials</h2>
          <p className="text-medium">
            What our clients say about working with us.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
            <div className="mb-5 flex gap-1 md:mb-6">
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
            </div>
            <h5 className="text-medium">
              "Hayes & Hare took our vision and made it real. The new brand and
              website have doubled our leads."
            </h5>
            <div className="mt-5 flex w-full flex-col items-start md:mt-6 md:w-fit md:flex-row md:items-center">
              <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                <img
                  src={images.portrait1.src}
                  alt=""
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold">Sarah Johnson</p>
                <p>CEO, Northline Coffee</p>
              </div>
            </div>
          </Card>
          <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
            <div className="mb-5 flex gap-1 md:mb-6">
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
            </div>
            <h5 className="text-medium">
              "Their process is clear and collaborative. We felt involved at
              every step, and the results speak for themselves."
            </h5>
            <div className="mt-5 flex w-full flex-col items-start md:mt-6 md:w-fit md:flex-row md:items-center">
              <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                <img
                  src={images.portrait2.src}
                  alt=""
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold">Michael Chen</p>
                <p>Founder, Summit Outfitters</p>
              </div>
            </div>
          </Card>
          <Card className="flex w-full flex-col items-start justify-between p-6 md:p-8">
            <div className="mb-5 flex gap-1 md:mb-6">
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
              <div className="shrink-0">
                <StarFull className="size-6 text-gilt-dark" />
              </div>
            </div>
            <h5 className="text-medium">
              "From strategy to launch, they handled everything. Our site is
              fast, beautiful, and easy to update."
            </h5>
            <div className="mt-5 flex w-full flex-col items-start md:mt-6 md:w-fit md:flex-row md:items-center">
              <div className="mb-4 size-12 min-h-12 min-w-12 overflow-hidden rounded-full md:mr-4 md:mb-0">
                <img
                  src={images.portrait3.src}
                  alt=""
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold">Emily Rodriguez</p>
                <p>Marketing Director, Lakeside Dental</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
