import { LAUNCH_MODE, PlaceholderPage } from "@/components/layout";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PlaceholderPage
      eyebrow="404"
      title="Page not found"
      description="That page doesn't exist or has moved."
      links={[
        { label: "Back to home", href: "/" },
        LAUNCH_MODE
          ? { label: "Get early access", href: "/start" }
          : { label: "Contact us", href: "/contact" },
      ]}
    />
  );
}
