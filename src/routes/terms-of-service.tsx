import { createFileRoute } from "@tanstack/react-router";
import { FileText, Scale, Users, CreditCard, AlertTriangle, Gavel } from "lucide-react";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Irisello CRM" },
      {
        name: "description",
        content:
          "The terms and conditions governing your use of the Irisello CRM platform and services.",
      },
      {
        property: "og:title",
        content: "Terms of Service — Irisello CRM",
      },
      {
        property: "og:description",
        content:
          "The terms and conditions governing your use of the Irisello CRM platform and services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsOfServicePage,
});

const SECTIONS = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    icon: FileText,
    body: [
      "By creating an account or otherwise using the Irisello platform (the \u201cService\u201d), you agree to be bound by these Terms of Service. If you do not agree, you may not access or use the Service.",
      "If you are using the Service on behalf of an organization, you represent that you have authority to bind that organization to these Terms.",
    ],
  },
  {
    id: "accounts",
    title: "Your Account",
    icon: Users,
    body: [
      "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.",
      "You must provide accurate and complete information when creating an account and keep it up to date. You may not share your account credentials or use the Service in a way that violates applicable law.",
      "We may suspend or terminate accounts that violate these Terms or applicable law.",
    ],
  },
  {
    id: "use-of-service",
    title: "Use of the Service",
    icon: FileText,
    body: [
      "You may use the Service only for lawful purposes and in accordance with these Terms. You are responsible for the content you upload and the actions you take through the Service.",
      "You agree not to misuse the Service, including by attempting to gain unauthorized access, interfering with its operation, reverse engineering it, or using it to transmit harmful or infringing content.",
      "You retain ownership of the data you submit to the Service. You grant us a limited license to process that data as necessary to operate and improve the Service for you.",
    ],
  },
  {
    id: "billing",
    title: "Subscriptions & Billing",
    icon: CreditCard,
    body: [
      "Paid plans are billed on a recurring basis until cancelled. You authorize us to charge your payment method for all fees associated with your subscription.",
      "Fees are non-refundable except where required by law. You can cancel your subscription at any time; cancellation takes effect at the end of the current billing period.",
      "We may change our pricing upon reasonable notice. Price changes apply to future billing cycles only.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    icon: Gavel,
    body: [
      "The Service, including its software, design, and branding, is owned by Irisello and protected by intellectual property laws. These Terms do not grant you any rights to our trademarks or proprietary technology.",
      "Feedback or suggestions you provide may be used by us without restriction or compensation.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    icon: AlertTriangle,
    body: [
      "The Service is provided \u201cas is\u201d and \u201cas available\u201d without warranties of any kind, whether express or implied. We do not guarantee that the Service will be uninterrupted, error-free, or secure.",
      "You are responsible for backing up your data. We are not liable for data loss resulting from your failure to maintain backups.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    icon: Scale,
    body: [
      "To the maximum extent permitted by law, Irisello shall not be liable for any indirect, incidental, special, or consequential damages, or for any loss of profits or data, arising from your use of the Service.",
      "Our total liability for any claim arising from these Terms or the Service shall not exceed the amount you paid us in the twelve months preceding the claim.",
    ],
  },
  {
    id: "termination",
    title: "Termination",
    icon: AlertTriangle,
    body: [
      "You may stop using the Service at any time. We may suspend or terminate your access if you breach these Terms.",
      "Upon termination, your right to use the Service ends immediately. You should export your data before termination, as we may delete it after a reasonable period.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    icon: FileText,
    body: [
      "We may revise these Terms from time to time. We will post the updated version on this page with a revised \u201clast updated\u201d date.",
      "Material changes will be communicated as appropriate. Continued use of the Service after changes take effect constitutes acceptance of the revised Terms.",
    ],
  },
];

function TermsOfServicePage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <Scale className="h-3.5 w-3.5 text-ember" />
            Legal
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            These terms govern your use of Irisello. Please read them carefully
            before using the Service.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: October 27, 2026
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
          {/* TOC */}
          <aside className="hidden lg:block">
            <nav className="sticky top-24 space-y-1">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="space-y-12">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Agreement Summary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                These Terms of Service form a legally binding agreement between
                you and Irisello governing your use of our platform. By using the
                Service, you acknowledge that you have read, understood, and
                agreed to be bound by these Terms.
              </p>
            </div>

            {SECTIONS.map((section) => (
              <div key={section.id} className="scroll-mt-24">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-ember">
                    <section.icon className="h-4.5 w-4.5" />
                  </span>
                  <h2
                    id={section.id}
                    className="font-display text-2xl font-semibold text-foreground"
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-3">
                  {section.body.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}

            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Contact Us
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                If you have questions about these Terms, contact us at{" "}
                <a
                  href="mailto:legal@irisello.example"
                  className="font-medium text-ember underline-offset-4 hover:underline"
                >
                  legal@irisello.example
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
