import "./globals.css";
import { Footer, Navbar } from "@/components/layout";

export const metadata = {
  title: {
    default: "Hayes & Hare — Branding & Web",
    template: "%s | Hayes & Hare",
  },
  description:
    "Hayes & Hare builds brands that work: strategy, identity, design and development that turn your vision into a market-ready digital presence.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-ivory-lightest text-pond-darkest antialiased">
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
