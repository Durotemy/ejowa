"use client";

import { useState } from "react";
import { site, waLink } from "@/lib/site";

const interests = ["Health Freedom", "Financial Freedom", "Time Freedom"];

const field =
  "w-full rounded-lg border border-black/10 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";
const label = "mb-1.5 block text-sm font-medium text-ink";

export function ApplicationForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const picked = data.getAll("interest").join(", ") || "Not specified";

    const message = [
      `*New Application — ${site.name}*`,
      ``,
      `Name: ${data.get("name")}`,
      `Phone/WhatsApp: ${data.get("phone")}`,
      `Email: ${data.get("email") || "—"}`,
      `Location: ${data.get("location")}`,
      `Occupation: ${data.get("occupation") || "—"}`,
      `Interested in: ${picked}`,
      `Referred by: ${data.get("referrer") || "—"}`,
      ``,
      `Why I want to join: ${data.get("why") || "—"}`,
    ].join("\n");

    window.open(waLink(site.applicationsTo, message), "_blank", "noopener");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-brand/20 bg-brand-soft p-8 text-center">
        <p className="text-2xl font-bold text-brand-dark">Thank you!</p>
        <p className="mt-2 text-muted">
          WhatsApp has opened with your application. Tap <strong>Send</strong>{" "}
          to submit it, and we will get back to you shortly.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-semibold text-brand underline underline-offset-4"
        >
          Fill the form again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="name" className={label}>Full name *</label>
        <input id="name" name="name" required className={field} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone / WhatsApp *</label>
        <input id="phone" name="phone" type="tel" required className={field} autoComplete="tel" placeholder="+234…" />
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" name="email" type="email" className={field} autoComplete="email" />
      </div>
      <div>
        <label htmlFor="location" className={label}>City / State *</label>
        <input id="location" name="location" required className={field} />
      </div>
      <div>
        <label htmlFor="occupation" className={label}>Occupation</label>
        <input id="occupation" name="occupation" className={field} />
      </div>

      <fieldset className="sm:col-span-2">
        <legend className={label}>What are you most interested in?</legend>
        <div className="flex flex-wrap gap-3">
          {interests.map((i) => (
            <label
              key={i}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:checked]:text-brand-dark"
            >
              <input type="checkbox" name="interest" value={i} className="accent-brand" />
              {i}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="sm:col-span-2">
        <label htmlFor="referrer" className={label}>Who referred you?</label>
        <input id="referrer" name="referrer" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="why" className={label}>Why do you want to join?</label>
        <textarea id="why" name="why" rows={4} className={field} />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full rounded-full bg-brand px-8 py-4 font-semibold text-white transition hover:bg-brand-dark sm:w-auto"
        >
          Submit application via WhatsApp
        </button>
        <p className="mt-3 text-xs text-muted">
          Submitting opens WhatsApp with your details filled in — just tap Send.
        </p>
      </div>
    </form>
  );
}
