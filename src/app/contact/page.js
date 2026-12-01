import { contactDetails } from "@/components/layout/site-config";
import { ContactForm } from "@/components/forms/contact-form";
import { Actions, PageHero, Section } from "@/components/sections";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Contact",
  description:
    "Questions, support or ready to talk about a project? Get in touch with Hayes & Hare. We reply within one business day.",
};

/** Side cards. Each `id` is a footer anchor (/contact#support, /contact#book-a-call). */
function InfoCard({ id, eyebrow, title, children, actions }) {
  return (
    <Card id={id} className="scroll-mt-6 p-6 md:p-8">
      <p className="mb-2 text-small font-semibold">{eyebrow}</p>
      <h2 className="mb-2 text-h5 font-bold">{title}</h2>
      <p>{children}</p>
      <Actions actions={actions} className="mt-5 md:mt-6" />
    </Card>
  );
}

export default function ContactPage() {
  const { email, bookingUrl, responseTime } = contactDetails;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        description={`Questions about a project, our process or an existing site? Send us a note and we'll get back to you within ${responseTime}.`}
      />

      <Section className="pt-0 md:pt-0 lg:pt-0">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <div className="w-full max-w-md">
            <h2 className="mb-5 text-h3 font-bold md:mb-6">Send a message</h2>
            <ContactForm responseTime={responseTime} />
          </div>
          <div className="grid content-start gap-6 md:gap-8">
            <InfoCard
              id="book-a-call"
              eyebrow="Book a call"
              title="Prefer to talk it through?"
              actions={[
                bookingUrl
                  ? { label: "Pick a time", href: bookingUrl, external: true }
                  : { label: "Request a call", href: "/start" },
              ]}
            >
              Book a free 20-minute intro call. We'll talk about your goals and
              whether early access is the right fit.
            </InfoCard>
            <InfoCard
              id="support"
              eyebrow="Support"
              title="Already a client?"
              actions={[{ label: "Client login", href: "/login", variant: "secondary" }]}
            >
              Log in to see your project files and updates, or use the form and
              mention your business name so we can find your project fast.
            </InfoCard>
            {email && (
              <InfoCard
                eyebrow="Email"
                title="Write to us directly"
                actions={[{ label: email, href: `mailto:${email}`, variant: "link", external: true }]}
              >
                Prefer email? We read everything that comes in.
              </InfoCard>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
