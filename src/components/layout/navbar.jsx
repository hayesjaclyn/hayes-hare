"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import React, { useEffect, useState } from "react";
import { KeyboardArrowDown } from "relume-icons";

import { Card } from "@/components/ui/card";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  LAUNCH_MODE,
  launchNav,
  isActivePath,
  logo,
  mainNav,
  navCtas,
} from "@/components/layout/site-config";

// Created once at module level (not per render) so motion doesn't remount it.
const MotionCard = motion.create(Card);

const useNavbarState = () => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 991px)");

  // The navbar now persists across routes, so close menus after navigating.
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  return {
    pathname,
    isMobile,
    isMobileMenuOpen,
    isDropdownOpen,
    toggleMobileMenu: () => setIsMobileMenuOpen((prev) => !prev),
    toggleDropdown: () => setIsDropdownOpen((prev) => !prev),
    openOnDesktopDropdownMenu: () => !isMobile && setIsDropdownOpen(true),
    closeOnDesktopDropdownMenu: () => !isMobile && setIsDropdownOpen(false),
    animateMobileMenu: isMobileMenuOpen ? "open" : "close",
    animateMobileMenuButtonSpan: isMobileMenuOpen
      ? ["open", "rotatePhase"]
      : "closed",
    animateDropdownMenu: isDropdownOpen ? "open" : "close",
    animateDropdownMenuIcon: isDropdownOpen ? "rotated" : "initial",
  };
};

/**
 * Top-level nav items are plain type in small tracked capitals (same style as
 * the hero eyebrow). Hover and the current page are shown with an underline.
 */
/** The main call to action: same plain type, always underlined in gold (like the owner's reference). */
const NAV_CTA = "underline decoration-gilt-dark";

const NAV_ITEM =
  "text-small font-semibold uppercase tracking-widest underline-offset-[6px] decoration-1 hover:underline aria-[current=page]:underline lg:text-tiny";

/** Plain <nav> on mobile, outlined Card on desktop (as in the Relume export). */
function DropdownPanel({ isMobile, children, ...props }) {
  const Panel = isMobile ? motion.nav : MotionCard;
  return <Panel {...props}>{children}</Panel>;
}

function NavLink({ href, pathname, className, children }) {
  const active = isActivePath(pathname, href);
  return (
    <Link
      href={href}
      className={className}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

/**
 * The navbar takes the colour scheme of the hero below it, so the two read as
 * one band: sage (scheme-2) on the homepage, ivory (scheme-1) elsewhere.
 * Add a route here if its first section uses scheme-2.
 */
const SAGE_TOP_ROUTES = ["/"];

/**
 * The navbar badge. When the pointer (or keyboard focus) enters the navbar,
 * the badge gives a small nod and the hare blinks once: an eyelid the colour
 * of its fur closes over the eye for a moment. Off under reduced motion.
 */
function NavEmblem() {
  return (
    <span className="relative inline-block origin-bottom group-hover/nav:animate-hare-nod group-focus-within/nav:animate-hare-nod motion-reduce:animate-none">
      <img
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className="logo-badge block h-20 w-auto md:h-24"
      />
      <span
        aria-hidden="true"
        className="hare-eyelid pointer-events-none absolute rounded-full border-b-2 border-pond-darkest bg-ivory group-hover/nav:animate-hare-blink group-focus-within/nav:animate-hare-blink motion-reduce:animate-none"
      />
    </span>
  );
}

export function Navbar() {
  const nav = useNavbarState();
  const scheme = SAGE_TOP_ROUTES.includes(nav.pathname) ? "scheme-2" : "scheme-1";

  // Launch mode: logo + "Get early access" only, on every screen size (no menu).
  if (LAUNCH_MODE) {
    return (
      <section
        data-navbar=""
        className={`group/nav z-[999] flex w-full items-center bg-scheme-background px-[5%] ${scheme}`}
      >
        <nav aria-label="Main" className="flex min-h-16 w-full items-center justify-between gap-6 md:min-h-18">
          <Link href="/" aria-label={`${logo.alt} — home`} className="py-2">
            <NavEmblem />
          </Link>
          <div className="flex items-center gap-6 md:gap-8">
            {launchNav.map((item) => (
              <NavLink key={item.href} href={item.href} pathname={nav.pathname} className={`py-2 ${NAV_ITEM}`}>
                {item.label}
              </NavLink>
            ))}
            <NavLink
              href={navCtas.primary.href}
              pathname={nav.pathname}
              className={`py-2 ${NAV_ITEM} ${NAV_CTA}`}
            >
              {navCtas.primary.label}
            </NavLink>
          </div>
        </nav>
      </section>
    );
  }

  return (
    <section
      data-navbar=""
      className={`group/nav z-[999] flex w-full items-center bg-scheme-background lg:min-h-18 lg:px-[5%] ${scheme}`}
    >
      <div className="size-full lg:flex lg:items-center lg:justify-between">
        <div className="flex min-h-16 items-center justify-between px-[5%] md:min-h-18 lg:min-h-full lg:px-0">
          <Link href="/" aria-label={`${logo.alt} — home`} className="py-2">
            <NavEmblem />
          </Link>
          <button
            type="button"
            aria-label={nav.isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={nav.isMobileMenuOpen}
            aria-controls="site-menu"
            className="-mr-2 flex size-12 flex-col items-center justify-center lg:hidden"
            onClick={nav.toggleMobileMenu}
          >
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-scheme-text"
              animate={nav.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: 8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: -45, transition: { delay: 0.2 } },
                closed: {
                  translateY: 0,
                  rotate: 0,
                  transition: { duration: 0.2 },
                },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-scheme-text"
              animate={nav.animateMobileMenu}
              variants={{
                open: { width: 0, transition: { duration: 0.1 } },
                closed: {
                  width: "1.5rem",
                  transition: { delay: 0.3, duration: 0.2 },
                },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6 bg-scheme-text"
              animate={nav.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: -8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: 45, transition: { delay: 0.2 } },
                closed: {
                  translateY: 0,
                  rotate: 0,
                  transition: { duration: 0.2 },
                },
              }}
            />
          </button>
        </div>
        <motion.div
          id="site-menu"
          variants={{
            open: { height: "var(--height-open, auto)" },
            close: { height: "var(--height-closed, 0)" },
          }}
          initial="close"
          exit="close"
          animate={nav.animateMobileMenu}
          transition={{ duration: 0.4 }}
          className="overflow-hidden px-[5%] lg:flex lg:items-center lg:overflow-visible lg:px-0 lg:[--height-closed:auto] lg:[--height-open:auto]"
        >
          {mainNav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                onMouseEnter={nav.openOnDesktopDropdownMenu}
                onMouseLeave={nav.closeOnDesktopDropdownMenu}
              >
                <button
                  type="button"
                  aria-expanded={nav.isDropdownOpen}
                  aria-haspopup="true"
                  className={`flex w-full items-center justify-between gap-2 py-3 text-left lg:flex-none lg:justify-start lg:px-4 lg:py-2 ${NAV_ITEM}`}
                  onClick={nav.toggleDropdown}
                >
                  {item.label}
                  <motion.span
                    variants={{
                      rotated: { rotate: 180 },
                      initial: { rotate: 0 },
                    }}
                    animate={nav.animateDropdownMenuIcon}
                    transition={{ duration: 0.3 }}
                  >
                    <KeyboardArrowDown className="size-4 text-scheme-text" />
                  </motion.span>
                </button>
                <AnimatePresence>
                  <DropdownPanel
                    isMobile={nav.isMobile}
                    variants={{
                      open: {
                        visibility: "visible",
                        opacity: "var(--opacity-open, 100%)",
                        display: "block",
                        y: 0,
                      },
                      close: {
                        visibility: "hidden",
                        opacity: "var(--opacity-close, 0)",
                        display: "none",
                        y: "var(--y-close, 0%)",
                      },
                    }}
                    animate={nav.animateDropdownMenu}
                    initial="close"
                    exit="close"
                    transition={{ duration: 0.2 }}
                    className="lg:absolute lg:z-50 lg:p-2 lg:[--y-close:25%]"
                  >
                    {item.children.map((child) => (
                      <NavLink
                        key={child.href}
                        href={child.href}
                        pathname={nav.pathname}
                        className="block py-3 pl-[5%] text-small hover:underline underline-offset-4 lg:px-4 lg:py-2"
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </DropdownPanel>
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={item.href}
                href={item.href}
                pathname={nav.pathname}
                className={`block py-3 first:pt-7 lg:px-4 lg:py-2 first:lg:pt-2 ${NAV_ITEM}`}
              >
                {item.label}
              </NavLink>
            ),
          )}
          <div className="pb-6 lg:flex lg:items-center lg:pb-0">
            {[navCtas.secondary, navCtas.primary].map((cta) => (
              <NavLink
                key={cta.href}
                href={cta.href}
                pathname={nav.pathname}
                className={`block py-3 lg:px-4 lg:py-2 ${NAV_ITEM} ${cta === navCtas.primary ? NAV_CTA : ""}`}
              >
                {cta.label}
              </NavLink>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
