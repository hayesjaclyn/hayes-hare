import Link from "next/link";
import React from "react";
import { ChevronRight } from "relume-icons";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Standard section shell (CLAUDE.md §6). Every inner-page section uses this,
 * so padding and gutters can't drift between pages.
 *   size="standard" → py-16 md:py-24 lg:py-28
 *   size="compact"  → py-12 md:py-16 lg:py-20
 *   scheme="scheme-2" → sage background (use sparingly; see CLAUDE.md §3)
 */
export function Section({ id, size = "standard", scheme = "scheme-1", className, children }) {
  return (
    <section
      id={id}
      className={cn(
        "px-[5%]",
        scheme,
        size === "compact" ? "py-12 md:py-16 lg:py-20" : "py-16 md:py-24 lg:py-28",
        className,
      )}
    >
      <div className="container">{children}</div>
    </section>
  );
}

/**
 * Button row from links. Each action: { label, href, variant?, external? }
 * variant: "default" | "secondary" | "link" | "alternate" | "secondary-alt" | "link-alt"
 */
export function Actions({ actions = [], align = "start", className }) {
  if (!actions.length) return null;
  return (
    <div
      className={cn(
        "mt-6 flex flex-wrap items-center gap-4 md:mt-8",
        align === "center" && "justify-center",
        className,
      )}
    >
      {actions.map((action) => {
        const isLink = action.variant === "link" || action.variant === "link-alt";
        const iconClass = action.variant === "link-alt" ? "text-white" : "text-scheme-text";
        const anchor = action.external ? (
          <a href={action.href} target="_blank" rel="noopener noreferrer">
            {action.label}
          </a>
        ) : (
          <Link href={action.href}>{action.label}</Link>
        );
        return (
          <Button
            key={`${action.href}-${action.label}`}
            asChild
            variant={action.variant ?? "default"}
            size={isLink ? "link" : "default"}
            iconRight={isLink ? <ChevronRight className={iconClass} /> : undefined}
          >
            {anchor}
          </Button>
        );
      })}
    </div>
  );
}

/**
 * Section header block: eyebrow → title → description → actions.
 * Centred by default (max-w-lg). Title uses the "Section title" role.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  align = "center",
  as: Heading = "h2",
  titleClassName = "text-h2",
  className = "mb-12 md:mb-18 lg:mb-20",
  children,
}) {
  return (
    <div
      className={cn(
        "w-full max-w-lg",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <p className="mb-3 font-semibold md:mb-4">{eyebrow}</p>}
      <Heading className={cn("mb-5 font-bold md:mb-6", titleClassName)}>
        {title}
      </Heading>
      {description && <p className="text-medium">{description}</p>}
      {children}
      <Actions actions={actions} align={align} />
    </div>
  );
}
