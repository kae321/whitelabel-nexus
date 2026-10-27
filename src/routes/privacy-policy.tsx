import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Lock, Database, Mail, Scale } from "lucide-react";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Irisello CRM" },
      {
        name: "description",
        content:
          "How Irisello collects, uses, and protects your personal information and customer data.",
      },
      {
        property: "og:title",
        content: "Privacy Policy — Irisello CRM",
      },
      {
        property: "og:description",
        content:
          "How Irisello collects, uses, and protects your personal information and customer data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

const SECTIONS = [
  {
    id: "information-we-collect",
    title: "Information We Collect",
    icon: Database,
    body: [
      "We collect information you provide directly to us when you create an account, including your name, email address, company name, and billing details.",
      "We also collect information about your use of the Service, such as log data, device information, and usage analytics. When you import customer contacts, that data is stored securely within your account and is governed by the permissions you set.",
      "Contact records, pipeline data, communications, and other content you upload are treated as your data. You control its visibility and retention.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    icon: Mail,
    body: [
      "We use the information we collect to provide, operate, and maintain the Service; to process transactions and send related notices; and to respond to your support requests.",
      "We may also use information to communicate with you about product updates, security alerts, and administrative messages, and to improve and develop new features.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    icon: Lock,
    body: [
      "We implement industry-standard technical and organizational measures to protect your data, including encryption in transit and at rest, role-based access controls, and regular security reviews.",
      "Access to customer data is restricted to authorized personnel who require it to operate the Service. Despite these measures, no method of transmission or storage is completely secure.",
      "In the event of a security incident, we will notify affected users in accordance with applicable legal requirements.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: Database,
    body: [
      "We retain your information for as long as your account is active or as needed to provide the Service. You may request deletion of your account and associated data at any time.",
      "We may retain certain information after account closure where required by law, to resolve disputes, or to enforce our agreements.",
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    icon: ShieldCheck,
    body: [
      "Depending on your location, you may have the right to access, correct, export, or delete your personal information. You can exercise these rights from within your account settings or by contacting us.",
      "We respond to verifiable requests within the timeframes required by applicable law.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies & Tracking",
    icon: Lock,
    body: [
      "We use cookies and similar technologies to operate the Service, remember your preferences, and understand how you use it. You can control cookies through your browser settings.",
      "Disabling certain cookies may affect functionality of the Service.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-Party Services",
    icon: Mail,
    body: [
      "The Service may integrate with third-party tools such as email providers, calendars, and payment processors. These providers have their own privacy policies governing how they handle your information.",
      "We are not responsible for the privacy practices of third-party services you connect to your account.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    icon: Scale,
    body: [
      "We may update this Privacy Policy from time to time. We will notify you of material changes by posting the updated policy on this page and, where appropriate, by email.",
      "The 'last updated' date at the top of this page indicates when the policy was last revised.",
    ],
  },
];

function PrivacyPolicyPage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-ember" />
            Legal
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Your privacy matters to us. This policy explains what information we
            collect, how we use it, and the choices you have.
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
                Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Irisello (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
                operates a customer relationship management platform (the
                &ldquo;Service&rdquo;). This Privacy Policy describes how we
                collect, use, and protect information when you use the Service.
                By using Irisello, you agree to the practices described here.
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
                If you have questions about this Privacy Policy or your data,
                contact us at{" "}
                <a
                  href="mailto:privacy@irisello.example"
                  className="font-medium text-ember underline-offset-4 hover:underline"
                >
                  privacy@irisello.example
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
