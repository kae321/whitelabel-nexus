import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Users,
  Workflow,
  CalendarClock,
  BarChart3,
  Mail,
  ShieldCheck,
  Zap,
  ArrowRight,
  Check,
} from "lucide-react";
import { LeadCaptureForm } from "@/components/lead-capture-form";

const HERO_IMAGE =
  "https://vibe.filesafe.space/1793126053009197612/assets/961c85c9-9f14-44be-9899-e898514eca6b.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Irisello CRM — All-in-one platform for customer relationships" },
      {
        name: "description",
        content:
          "Irisello is an all-in-one CRM for managing contacts, pipelines, appointments, and customer relationships. Automate workflows and grow faster.",
      },
      {
        property: "og:title",
        content: "Irisello CRM — All-in-one platform for customer relationships",
      },
      {
        property: "og:description",
        content:
          "Manage contacts, pipelines, appointments, and customer relationships in one place. Automate workflows and grow faster.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const FEATURES = [
  {
    icon: Users,
    title: "Unified contact management",
    description:
      "Every conversation, note, and history in one record. Build rich customer profiles your whole team can act on.",
  },
  {
    icon: Workflow,
    title: "Visual pipelines",
    description:
      "Drag-and-drop deals across stages. See exactly where every opportunity stands and what needs attention next.",
  },
  {
    icon: CalendarClock,
    title: "Appointments & calendars",
    description:
      "Book, reschedule, and confirm appointments with automated reminders that cut no-shows to near zero.",
  },
  {
    icon: Mail,
    title: "Email & SMS automation",
    description:
      "Trigger personalized sequences by behavior or stage. Reach the right contact at exactly the right moment.",
  },
  {
    icon: BarChart3,
    title: "Reporting & analytics",
    description:
      "Real-time dashboards for revenue, activity, and team performance. Decisions backed by live data, not guesses.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade security",
    description:
      "Role-based access, audit logs, and encrypted data keep customer information protected at every layer.",
  },
];

const STATS = [
  { value: "12k+", label: "Teams onboarded" },
  { value: "98%", label: "Pipeline visibility" },
  { value: "3.4x", label: "Faster follow-ups" },
  { value: "24/7", label: "Automation uptime" },
];

const STEPS = [
  {
    step: "01",
    title: "Import your contacts",
    description:
      "Bring in leads from a spreadsheet, form, or your existing tools in minutes — no manual data entry.",
  },
  {
    step: "02",
    title: "Build your pipeline",
    description:
      "Map your sales stages, set automations, and let Irisello move deals forward while you focus on closing.",
  },
  {
    step: "03",
    title: "Automate & scale",
    description:
      "Trigger emails, texts, and tasks automatically. Watch your dashboard turn activity into revenue.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$29",
    period: "/user / month",
    description: "For small teams getting organized.",
    features: ["Up to 2,500 contacts", "2 pipelines", "Email automation", "Basic reporting"],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$79",
    period: "/user / month",
    description: "For scaling sales teams.",
    features: [
      "Unlimited contacts",
      "Unlimited pipelines",
      "Email + SMS automation",
      "Advanced reporting",
      "Appointment scheduling",
      "API access",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations.",
    features: [
      "Everything in Growth",
      "Dedicated success manager",
      "Custom roles & permissions",
      "SSO & audit logs",
      "Priority support",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <Zap className="h-3.5 w-3.5 text-ember" />
              The all-in-one CRM platform
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Close more deals with a{" "}
              <span className="text-ember-gradient">CRM that works for you</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Irisello brings your contacts, pipelines, appointments, and automations into one place
              — so your team spends less time on busywork and more time building relationships that
              close.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="ember-gradient inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-ember-foreground shadow-md transition-opacity hover:opacity-90"
              >
                Start free trial
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
              >
                Book a demo
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No credit card required &middot; 14-day free trial
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-6 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything your team needs to grow
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One platform replaces a dozen disconnected tools — and the manual work that comes with
            them.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-ember/40 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-ember transition-colors group-hover:ember-gradient group-hover:text-ember-foreground">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border/60 bg-card/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Up and running in three steps
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              No lengthy onboarding. No consultants. Just results.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((item) => (
              <div key={item.step} className="relative">
                <div className="font-display text-5xl font-bold text-ember/30">{item.step}</div>
                <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free. Upgrade when your team is ready to scale.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRICING.map((plan) => (
            <div
              key={plan.name}
              className={
                "relative flex flex-col rounded-2xl border bg-card p-6 " +
                (plan.highlighted ? "border-ember shadow-lg ring-1 ring-ember/20" : "border-border")
              }
            >
              {plan.highlighted ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full ember-gradient px-3 py-1 text-xs font-semibold text-ember-foreground">
                  Most popular
                </span>
              ) : null}
              <h3 className="font-display text-lg font-semibold text-foreground">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold text-foreground">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                to="/"
                className={
                  "mt-8 inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 " +
                  (plan.highlighted
                    ? "ember-gradient text-ember-foreground"
                    : "border border-border bg-background text-foreground hover:bg-accent")
                }
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url(${HERO_IMAGE})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="relative mx-auto max-w-5xl">
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div className="text-center lg:text-left">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Ready to grow with Irisello?
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    Join thousands of teams using Irisello to manage customer relationships and
                    close more deals.
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center justify-center gap-2.5 lg:justify-start">
                      <Check className="h-4 w-4 text-ember" />
                      14-day free trial — no credit card
                    </li>
                    <li className="flex items-center justify-center gap-2.5 lg:justify-start">
                      <Check className="h-4 w-4 text-ember" />
                      Set up in minutes
                    </li>
                    <li className="flex items-center justify-center gap-2.5 lg:justify-start">
                      <Check className="h-4 w-4 text-ember" />
                      Cancel anytime
                    </li>
                  </ul>
                </div>
                <LeadCaptureForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
