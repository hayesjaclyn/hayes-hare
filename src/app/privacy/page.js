import { PlaceholderPage, placeholderPages } from "@/components/layout";

const page = placeholderPages["privacy"];

export const metadata = { title: page.title, description: page.description };

export default function PrivacyPage() {
  return <PlaceholderPage {...page} />;
}
