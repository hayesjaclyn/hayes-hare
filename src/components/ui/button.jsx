import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-3 rounded-button whitespace-nowrap disabled:pointer-events-none disabled:opacity-50", {
    variants: {
        variant: {
            // Solid glass: colour + btn-glass sheen (globals.css).
            default: "btn-glass bg-pond font-medium text-scheme-btn-text hover:bg-pond-dark btn-light:bg-white btn-light:text-neutral-darkest btn-light:hover:bg-neutral-lightest",
            gilt: "btn-glass bg-gilt font-medium text-pond-darkest hover:bg-gilt-light",
            alternate: "btn-glass bg-white font-medium text-neutral-darkest hover:bg-neutral-lightest",
            // Frosted glass: translucent white + blur over whatever is behind.
            secondary: "btn-glass btn-frost bg-white-40 font-medium hover:bg-white-60 alternate:bg-white-15 alternate:text-white alternate:hover:bg-white-20",
            "secondary-alt": "btn-glass btn-frost bg-white-15 font-medium text-white hover:bg-white-20",
            link: "gap-2 text-scheme-text focus-visible:underline",
            "link-alt": "gap-2 text-white focus-visible:underline",
            ghost: "hover:bg-neutral-darkest hover:text-white",
            none: "",
        },
        size: {
            default: "px-5 py-2", // compact pill, same as sm (CLAUDE.md §5)
            sm: "px-5 py-2",
            link: "p-0",
            icon: "size-10",
            none: "",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
    },
});
function Button({ className, variant, size, asChild = false, iconLeft, iconRight, children, ...props }) {
    const Comp = asChild ? Slot : "button";
    return (<Comp data-slot="button" data-variant={variant || "default"} className={cn(buttonVariants({ variant, size, className }))} {...props}>
      {iconLeft && iconLeft}
      <Slottable>{children}</Slottable>
      {iconRight && iconRight}
    </Comp>);
}
export { Button, buttonVariants };
