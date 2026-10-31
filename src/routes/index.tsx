import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, Workflow, CalendarClock, BarChart3, Mail, ShieldCheck, Check } from "lucide-react";
import { LeadCaptureForm } from "@/components/lead-capture-form";
import { AppScroller } from "@/components/app-scroller";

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
      <div className="irisello-hero-section">
        <div className="container">
          <span className="hero-badge">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M10.07 16.94A4.32 4.32 0 0 1 12 16a4.32 4.32 0 0 1 1.93.44" />
              <path d="M16 8.5a4.5 4.5 0 0 1-8 0c0-1.07.7-2.3 2.1-3.2a4.5 4.5 0 0 1 3.8 0c1.4.9 2.1 2.13 2.1 3.2z" />
              <path d="M14.5 10.5h.01" />
              <path d="M9.5 10.5h.01" />
              <path d="M12 20a10 10 0 1 1 0-20 10 10 0 0 1 0 20zM2 12h3" />
              <path d="M19 12h3" />
            </svg>
            #1 CRM for Growing Businesses
          </span>

          <h1>Unify Your Sales &amp; Marketing in One Powerful Platform</h1>

          <p className="hero-subtitle">
            Irisello combines advanced CRM capabilities with integrated marketing automation to help
            you attract, engage, and delight customers at every stage of their journey.
          </p>

          <div className="hero-buttons">
            <a href="#trial" className="btn btn-primary">
              Start Free Trial &rarr;
            </a>
            <a href="#demo" className="btn btn-secondary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Watch Demo
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">50,000+</span>
              <span className="stat-label">Active Users</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">4.9/5</span>
              <span className="stat-label">Customer Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">98%</span>
              <span className="stat-label">Satisfaction Rate</span>
            </div>
          </div>
        </div>
      </div>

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

      {/* App scroller */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <AppScroller />
      </section>

      {/* Features */}
      <section
        id="demo"
        className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
      >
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
          <div className="mt-6">
            <Link
              to="/pricing"
              className="ember-gradient inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-ember-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              View full pricing &rarr;
            </Link>
          </div>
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
