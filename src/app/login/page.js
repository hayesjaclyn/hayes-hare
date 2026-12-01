import { PlaceholderPage, placeholderPages } from "@/components/layout";

const page = placeholderPages["login"];

export const metadata = { title: page.title, description: page.description };

export default function LoginPage() {
  return <PlaceholderPage {...page} />;
}
