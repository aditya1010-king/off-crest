"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", email: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  function validate(v: FormState): Errors {
    const e: Errors = {};
    if (!v.name.trim()) e.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
    if (!v.message.trim() || v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    return e;
  }

  function handleChange(name: keyof FormState, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitting(true);
    // Phase 1 has no backend yet, so this simulates a real submission.
    // Next step (Phase 2): POST to an API route that emails the team /
    // writes to Supabase.
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setValues(EMPTY);
    }, 700);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center text-center py-16 px-6 bg-charcoal border-2 border-charcoal-light rounded-md" role="status">
        <div className="w-14 h-14 rounded-full bg-crest-red flex items-center justify-center mb-5">
          <Check size={26} className="text-paper" />
        </div>
        <h3 className="font-display text-2xl mb-2">Message Sent</h3>
        <p className="opacity-65 text-sm max-w-sm mb-6">
          Thanks for reaching out — the OFF CREST team will get back to you within 1-2 business days.
        </p>
        <button
          onClick={() => setSent(false)}
          className="font-mono text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-sm border-2 border-paper"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-widest opacity-60 block mb-2">
          Name
        </label>
        <input
          id="contact-name"
          value={values.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`w-full bg-charcoal border-2 rounded-sm py-3.5 px-4 text-sm outline-none transition-colors ${
            errors.name ? "border-crest-red" : "border-charcoal-light focus:border-paper"
          }`}
        />
        {errors.name && <p id="contact-name-error" className="text-crest-red text-xs font-mono mt-1.5">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-widest opacity-60 block mb-2">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          placeholder="you@email.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={`w-full bg-charcoal border-2 rounded-sm py-3.5 px-4 text-sm outline-none transition-colors ${
            errors.email ? "border-crest-red" : "border-charcoal-light focus:border-paper"
          }`}
        />
        {errors.email && <p id="contact-email-error" className="text-crest-red text-xs font-mono mt-1.5">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-widest opacity-60 block mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          value={values.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="How can we help?"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`w-full bg-charcoal border-2 rounded-sm py-3.5 px-4 text-sm outline-none transition-colors resize-none ${
            errors.message ? "border-crest-red" : "border-charcoal-light focus:border-paper"
          }`}
        />
        {errors.message && <p id="contact-message-error" className="text-crest-red text-xs font-mono mt-1.5">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="flex items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wider px-7 py-4 rounded-sm bg-crest-red text-paper shadow-panel hover:-translate-y-0.5 transition-transform disabled:opacity-60 disabled:pointer-events-none"
      >
        <Send size={15} /> {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
