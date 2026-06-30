"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { submitLead } from "@/lib/api";
import { useAppDispatch } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";

type LeadFormProps = {
  source: "newsletter" | "contact";
  compact?: boolean;
};

export function LeadForm({ source, compact = false }: LeadFormProps) {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "");
    const name = String(form.get("name") ?? "");
    const phone = String(form.get("phone") ?? "");
    const message = String(form.get("message") ?? "");

    try {
      const result = await submitLead({ email, name, phone, message, source });
      dispatch(addToast({ title: result.message, type: "success" }));
      event.currentTarget.reset();
    } catch {
      setError("Something went wrong. Please try again in a moment.");
      dispatch(addToast({ title: "Unable to submit", description: "Please try again.", type: "error" }));
    } finally {
      setLoading(false);
    }
  }

  if (compact) {
    return (
      <form onSubmit={onSubmit} className="mt-6">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            placeholder="Enter your email"
            className="focus-ring min-h-12 flex-1 rounded-md border bg-white px-4 text-sm text-ink dark:border-leaf-900 dark:bg-ink dark:text-white"
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            <Send className="h-4 w-4" />
            {loading ? "Sending..." : "Subscribe"}
          </button>
        </div>
        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </form>
    );
  }

  return (
    <form onSubmit={onSubmit} className="surface rounded-md border p-5 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-semibold">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-sm font-semibold">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-phone" className="text-sm font-semibold">
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="text-sm font-semibold">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm"
            style={{ borderColor: "var(--border)" }}
          />
        </div>
      </div>
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <button type="submit" className="btn-primary mt-5 w-full sm:w-auto" disabled={loading}>
        <Send className="h-4 w-4" />
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
