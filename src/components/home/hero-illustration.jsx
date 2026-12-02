"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import React from "react";

import { images } from "@/content/images";

/**
 * The hero painting with gentle cloud parallax. The base image has clean sky
 * where the three movable clouds were; each cloud is a transparent layer at
 * its original spot that drifts a little as the hero scrolls away. At the top
 * of the page (and with reduced motion, or before JS loads) everything sits
 * exactly as painted. The hare's head is its own layer too: it looks up and
 * blinks when the navbar is hovered (pure CSS, see globals.css).
 */
// Scroll distance (px) over which the clouds reach their full drift. Roughly
// one hero height; useTransform clamps, so they rest once it's scrolled past.
const DRIFT_DISTANCE = 900;

function Cloud({ cloud, scrollY, still }) {
  const y = useTransform(scrollY, [0, DRIFT_DISTANCE], ["0%", `${cloud.drift}%`]);
  return (
    <motion.img
      src={cloud.src}
      width={cloud.width}
      height={cloud.height}
      alt=""
      aria-hidden="true"
      loading="eager"
      decoding="async"
      className="pointer-events-none absolute h-auto will-change-transform"
      style={{
        left: `${cloud.x}%`,
        top: `${cloud.y}%`,
        width: `${cloud.w}%`,
        y: still ? 0 : y,
      }}
    />
  );
}

export function HeroIllustration() {
  const { hero } = images;
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const head = hero.hareHead;
  return (
    <div className="relative">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_7%)]">
        <img
          src={hero.src}
          srcSet={hero.srcSet}
          sizes="100vw"
          width={hero.width}
          height={hero.height}
          alt={hero.alt}
          fetchPriority="high"
          className="block h-auto w-full"
        />
        {hero.clouds.map((cloud) => (
          <Cloud key={cloud.src} cloud={cloud} scrollY={scrollY} still={still} />
        ))}
      </div>
      {/* The hare's head sits outside the top fade so its ears stay crisp. It
          looks up and blinks while the navbar is hovered (CSS in globals.css:
          .hero-hare-head / .hero-hare-eyelid). */}
      <div
        aria-hidden="true"
        className="hero-hare-head pointer-events-none absolute"
        style={{ left: `${head.x}%`, top: `${head.y}%`, width: `${head.w}%`, transformOrigin: head.origin }}
      >
        <img src={head.src} width={head.width} height={head.height} alt="" className="block h-auto w-full" />
        <span
          className="hero-hare-eyelid absolute"
          style={{
            left: `${head.eye.left}%`,
            top: `${head.eye.top}%`,
            width: `${head.eye.width}%`,
            height: `${head.eye.height}%`,
          }}
        />
      </div>
    </div>
  );
}
