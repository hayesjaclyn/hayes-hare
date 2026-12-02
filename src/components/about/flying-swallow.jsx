import React from "react";

import { images } from "@/content/images";

/**
 * The hare-at-the-website illustration with the swallow flapping its wings.
 * The base image has clean sky where the bird was; the bird is an 8-frame
 * strip shown through a window at its painted spot and stepped by CSS
 * (`.swallow-flap` in globals.css): two quick wingbeats, then a glide, while
 * the bird bobs gently. With reduced motion it simply holds still.
 */
export function FlyingSwallowIllustration() {
  const { base, swallow } = images.identityFlying;
  return (
    <div className="relative">
      <img
        src={base.src}
        srcSet={base.srcSet}
        sizes="(min-width: 1440px) 1296px, 90vw"
        alt={base.alt}
        width={base.width}
        height={base.height}
        loading="lazy"
        className="block h-auto w-full"
      />
      <div
        aria-hidden="true"
        className="swallow-flight pointer-events-none absolute"
        style={{ left: `${swallow.left}%`, top: `${swallow.top}%`, width: `${swallow.width}%` }}
      >
        <div
          className="swallow-flap"
          style={{ backgroundImage: `url(${swallow.src})`, backgroundSize: `${swallow.frames * 100}% 100%` }}
        />
      </div>
    </div>
  );
}
