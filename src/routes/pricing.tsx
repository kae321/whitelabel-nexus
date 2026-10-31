import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Irisello CRM — Simple, transparent pricing" },
      {
        name: "description",
        content:
          "Choose the Irisello plan that fits your business. No hidden fees, no surprises — monthly or annual billing with a 20% yearly discount.",
      },
      {
        property: "og:title",
        content: "Irisello CRM — Simple, transparent pricing",
      },
      {
        property: "og:description",
        content:
          "Starter, Professional, and Ultimate plans with transparent monthly and annual pricing. No hidden fees.",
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
    </div>
  );
}
