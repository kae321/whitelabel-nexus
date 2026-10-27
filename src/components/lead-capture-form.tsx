import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { buildTrackingPayload, postTrackingEvent } from "@/lib/form-tracking";

const FORM_ID = "home-lead-capture";
const FORM_NAME = "Home Lead Capture";

export function LeadCaptureForm() {
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = buildTrackingPayload(FORM_ID, FORM_NAME);
    payload.formData = {
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
    };
    payload.formLabels = {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
      phone: "Phone",
    };
    postTrackingEvent(payload);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-border bg-card p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full ember-gradient text-ember-foreground">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
          Thanks — you're on the list!
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          We'll be in touch shortly to set up your Irisello trial.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <h3 className="font-display text-xl font-semibold text-foreground">Start your free trial</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Tell us where to send your invite. No credit card required.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="lc-first-name" className="text-sm font-medium text-foreground">
            First name
          </label>
          <input
            id="lc-first-name"
            name="first_name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-ember focus:ring-2 focus:ring-ember/30"
            placeholder="Jane"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="lc-last-name" className="text-sm font-medium text-foreground">
            Last name
          </label>
          <input
            id="lc-last-name"
            name="last_name"
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-ember focus:ring-2 focus:ring-ember/30"
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="mt-4 space-y-1.5">
        <label htmlFor="lc-email" className="text-sm font-medium text-foreground">
          Work email
        </label>
        <input
          id="lc-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-ember focus:ring-2 focus:ring-ember/30"
          placeholder="jane@company.com"
        />
      </div>

      <div className="mt-4 space-y-1.5">
        <label htmlFor="lc-phone" className="text-sm font-medium text-foreground">
          Phone
        </label>
        <input
          id="lc-phone"
          name="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-ember focus:ring-2 focus:ring-ember/30"
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <button
        type="submit"
        className="ember-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-ember-foreground shadow-md transition-opacity hover:opacity-90"
      >
        Get started free
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        By submitting, you agree to our{" "}
        <a href="/terms-of-service" className="text-ember underline-offset-4 hover:underline">
          Terms
        </a>{" "}
        and{" "}
        <a href="/privacy-policy" className="text-ember underline-offset-4 hover:underline">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
