"use client";

import { useEffect, useState, type FormEvent } from "react";
import { INTENTS, type Intent, wa } from "@/lib/site";
import { ArrowRight, WhatsApp } from "./Icons";

type Variant = "general" | "matta-sure" | "mainland";

const PROPERTY_TYPES = ["Land", "House", "Apartment", "Commercial property", "Other"];
const MAINLAND_ROLES = ["Investor", "Property owner", "Future occupant", "Corporate client"];

/**
 * Enquiry form that composes a tidy WhatsApp message — no data is stored on
 * the site. The general variant reads ?interest= so links across the site can
 * pre-select what the visitor wants to do.
 */
export default function EnquiryForm({ variant = "general" }: { variant?: Variant }) {
  const [interest, setInterest] = useState<Intent>(variant === "matta-sure" ? "Verify an Opportunity" : "Buy");
  const [role, setRole] = useState(MAINLAND_ROLES[0]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (variant !== "general") return;
    const q = new URLSearchParams(window.location.search).get("interest");
    const match = INTENTS.find((i) => i === q);
    // Sync the pre-selection from the URL once on mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setInterest(match);
  }, [variant]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const name = get("name");
    const phone = get("phone");
    if (!name || !phone) {
      setError("Please add your name and phone number so an advisor can reach you.");
      return;
    }
    setError("");

    const lines = ["Hello House Mattas,", "", `Name: ${name}`, `Phone: ${phone}`];
    if (variant === "general") lines.push(`I'd like to: ${interest}`);
    if (variant === "matta-sure") {
      lines.push("Request: Matta-Sure™ property verification");
      if (get("type")) lines.push(`Property type: ${get("type")}`);
      if (get("location")) lines.push(`Location: ${get("location")}`);
    }
    if (variant === "mainland") {
      lines.push("Re: The Mainland Apartment Project", `I am a/an: ${role}`);
    }
    if (get("message")) lines.push(`Message: ${get("message")}`);

    window.open(wa(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  const chip =
    "inline-flex min-h-[44px] items-center border border-navy/20 px-4 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-navy/70 transition-colors duration-300 hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-9">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-muted">Full name</span>
          <input name="name" type="text" autoComplete="name" required className="field" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Phone / WhatsApp</span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required className="field" placeholder="080…" />
        </label>
      </div>

      {variant === "general" && (
        <fieldset>
          <legend className="eyebrow mb-4 text-muted">I’m looking to</legend>
          <div className="flex flex-wrap gap-2">
            {INTENTS.map((opt) => (
              <label key={opt} className="cursor-pointer">
                <input type="radio" name="interest" value={opt} checked={interest === opt} onChange={() => setInterest(opt)} className="peer sr-only" />
                <span className={chip}>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {variant === "matta-sure" && (
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow text-muted">Property type</span>
            <select name="type" className="field" defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="eyebrow text-muted">Property location</span>
            <input name="location" type="text" className="field" placeholder="Area, Lagos" />
          </label>
        </div>
      )}

      {variant === "mainland" && (
        <fieldset>
          <legend className="eyebrow mb-4 text-muted">I am a/an</legend>
          <div className="flex flex-wrap gap-2">
            {MAINLAND_ROLES.map((opt) => (
              <label key={opt} className="cursor-pointer">
                <input type="radio" name="role" value={opt} checked={role === opt} onChange={() => setRole(opt)} className="peer sr-only" />
                <span className={chip}>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <label className="block">
        <span className="eyebrow text-muted">Message</span>
        <textarea
          name="message"
          rows={4}
          className="field resize-none"
          placeholder={
            variant === "matta-sure"
              ? "Tell us about the property and what you’d like us to verify."
              : variant === "mainland"
                ? "Tell us what you’d like to know about the project."
                : "Tell us a little about the property decision you’re making."
          }
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-[#9b2c1f]">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-navy w-full sm:w-auto">
          <WhatsApp width={16} height={16} /> Send via WhatsApp <ArrowRight />
        </button>
        <p className="text-xs leading-relaxed text-muted sm:max-w-[15rem]">
          Your message opens in WhatsApp, ready to send. Nothing is stored on this website.
        </p>
      </div>
    </form>
  );
}
