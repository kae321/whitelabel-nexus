import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Check,
  Megaphone,
  PenLine,
  TrendingUp,
  ShoppingCart,
  CalendarDays,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Irisello CRM — Simple, transparent pricing" },
      {
        name: "description",
        content:
          "Choose the Irisello plan that fits your business. No hidden fees, no surprises — monthly or annual billing with a 20% yearly discount, plus optional add-on services.",
      },
      {
        property: "og:title",
        content: "Irisello CRM — Simple, transparent pricing",
      },
      {
        property: "og:description",
        content:
          "Starter, Professional, and Ultimate plans with transparent monthly and annual pricing, plus add-on services. No hidden fees.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

type Plan = {
  id: string;
  name: string;
  description: string;
  monthly: number;
  yearly: number;
  features: { text: string; strong?: boolean }[];
  popular?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For individuals and small teams starting out.",
    monthly: 97,
    yearly: 80,
    features: [
      { text: "Unlimited Contacts" },
      { text: "Basic Automations" },
      { text: "Website & Funnel Builder" },
      { text: "Appointment Scheduling" },
    ],
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing businesses that need more power.",
    monthly: 297,
    yearly: 247,
    popular: true,
    features: [
      { text: "Everything in Starter, plus:", strong: true },
      { text: "Advanced Automations" },
      { text: "Affiliate Manager" },
      { text: "Reputation Management" },
      { text: "API Access" },
    ],
  },
  {
    id: "ultimate",
    name: "Ultimate",
    description: "For established businesses and agencies.",
    monthly: 497,
    yearly: 414,
    features: [
      { text: "Everything in Professional, plus:", strong: true },
      { text: "Advanced Reporting" },
      { text: "Dedicated Account Manager" },
      { text: "Content AI" },
      { text: "Priority Support" },
    ],
  },
];

type Addon = {
  name: string;
  price: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const ADDONS: Addon[] = [
  {
    name: "Facebook/Google Ads",
    price: "$497/month",
    description:
      "Professional ad campaign setup and management. Includes creative design, targeting, and monthly optimization. Ad spend billed separately.",
    href: "https://irisello.com/facebook-google-ads---ad-ons",
    icon: Megaphone,
  },
  {
    name: "Content Creation",
    price: "$297/month",
    description:
      "8 social media posts per month with graphics. Includes captions, hashtags, and scheduled posting to your platforms.",
    href: "https://irisello.com/content-creation---ad-ons",
    icon: PenLine,
  },
  {
    name: "SEO Optimization",
    price: "$397/month",
    description:
      "Monthly SEO improvements including keyword research, content optimization, local SEO, and Google Business Profile management.",
    href: "https://irisello.com/seo-optimization---ad-ons",
    icon: TrendingUp,
  },
  {
    name: "E-commerce Store",
    price: "$1,997 setup",
    description:
      "Complete online store with product catalog, shopping cart, payment processing, and inventory management. Plus $97/month hosting.",
    href: "https://irisello.com/e-commerce-store---ad-ons",
    icon: ShoppingCart,
  },
  {
    name: "Advanced Booking",
    price: "$197/month",
    description:
      "Multi-staff scheduling, resource management, package booking, membership systems, and class/group booking capabilities.",
    href: "https://irisello.com/advanced-booking---ad-ons",
    icon: CalendarDays,
  },
  {
    name: "Custom Integration",
    price: "Starting at $497",
    description:
      "Connect your existing tools and software. Pricing varies based on complexity. Examples: Zapier, QuickBooks, specialized industry software.",
    href: "https://irisello.com/custom-integration---ad-ons",
    icon: Workflow,
  },
];

function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="pricing-page">
      <div className="pricing-section">
        <h2>Simple, Transparent Pricing</h2>
        <p className="pricing-subtitle">
          Choose the plan that&apos;s right for your business. No hidden fees, no surprises.
        </p>

        <div className="pricing-toggle">
          <span className={`toggle-label ${yearly ? "" : "active"}`}>Monthly</span>
          <input
            type="checkbox"
            id="plan-toggle"
            className="toggle-checkbox"
            checked={yearly}
            onChange={(e) => setYearly(e.target.checked)}
          />
          <label htmlFor="plan-toggle" className="toggle-switch" />
          <span className={`toggle-label ${yearly ? "active" : ""}`}>
            Yearly <span className="toggle-save">Save 20%</span>
          </span>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan) => (
            <div key={plan.id} className={`pricing-card ${plan.popular ? "popular" : ""}`}>
              {plan.popular ? <div className="popular-badge">Most Popular</div> : null}
              <h3>{plan.name}</h3>
              <p className="card-description">{plan.description}</p>

              <div className="price-container">
                <span className="price">${yearly ? plan.yearly : plan.monthly}</span>
                <span className="price-suffix">/mo</span>
                <p className="price-note">{yearly ? "Billed annually" : "Billed monthly"}</p>
              </div>

              <ul className="features">
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <Check className="feature-check" />
                    {feature.strong ? <strong>{feature.text}</strong> : feature.text}
                  </li>
                ))}
              </ul>

              <Link to="/" hash="trial" className="cta-button">
                Choose Plan
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Add-on services */}
      <section className="addon-section">
        <h2>Add-On Services</h2>
        <p className="addon-subtitle">Enhance any package with these powerful add-ons</p>

        <div className="addon-grid">
          {ADDONS.map((addon) => {
            const Icon = addon.icon;
            return (
              <a
                key={addon.name}
                href={addon.href}
                target="_blank"
                rel="noopener noreferrer"
                className="addon-card-link"
              >
                <div className="addon-card">
                  <Icon className="addon-icon" aria-hidden="true" />
                  <h3>{addon.name}</h3>
                  <div className="addon-price">{addon.price}</div>
                  <p className="addon-description">{addon.description}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
