import { PlaceholderPage, placeholderPages } from "@/components/layout";

const page = placeholderPages["accessibility"];

export const metadata = { title: page.title, description: page.description };

export default function AccessibilityPage() {
  return <PlaceholderPage {...page} />;
}
