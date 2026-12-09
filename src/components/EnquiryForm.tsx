"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppButton";

type Props = {
  type: "quote" | "contact";
  services: { slug: string; title: string }[];
  whatsapp: string;
};

type Status = { state: "idle" | "sending" | "done" | "error"; error?: string; fieldErrors?: Record<string, string> };

function Field({ label, name, error, children, className = "" }: { label: string; name: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p>}
    </div>
  );
}

export function EnquiryForm({ type, services, whatsapp }: Props) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const serviceRef = useRef<HTMLSelectElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const [summary, setSummary] = useState("");

  // Pre-select from ?service= or ?topic= links without making the page dynamic.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const s = services.find((x) => x.slug === q.get("service"));
    if (s && serviceRef.current) serviceRef.current.value = s.title;
    if (q.get("topic") === "careers" && subjectRef.current) subjectRef.current.value = "Careers";
  }, [services, status.state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const payload = { ...data, type, consent: fd.get("consent") === "on" };
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!json.ok) {
        setStatus({ state: "error", error: json.error, fieldErrors: json.fieldErrors });
        return;
      }
      setSummary(
        `Hello Mokaliki, I just submitted a ${type === "quote" ? "quote request" : "message"} on your website.\nName: ${data.name}\n${
          data.service ? `Service: ${data.service}\n` : ""
        }${data.location ? `Location: ${data.location}\n` : ""}`,
      );
      setStatus({ state: "done" });
    } catch {
      setStatus({ state: "error", error: "Network error. Please try again or reach us on WhatsApp." });
    }
  }

  const fe = status.fieldErrors ?? {};
  const aria = (n: string) => (fe[n] ? { "aria-invalid": true, "aria-describedby": `${n}-error` } : {});

  return (
    <AnimatePresence mode="wait">
      {status.state === "done" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-ink/10 bg-white p-10 text-center"
          role="status"
        >
          <CheckCircle2 className="mx-auto h-14 w-14 text-amber" strokeWidth={1.5} />
          <h3 className="mt-6 text-2xl font-bold">Thank you — we&apos;ve received it.</h3>
          <p className="mx-auto mt-3 max-w-md text-steel-600">
            An engineer will review your {type === "quote" ? "requirement" : "message"} and respond, usually within one business day.
            For anything urgent, continue on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(summary)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-[#25D366] text-white hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp
            </a>
            <button className="btn-ghost" onClick={() => setStatus({ state: "idle" })}>Send another</button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={onSubmit}
          noValidate
          className="grid gap-5 border border-ink/10 bg-white p-6 sm:grid-cols-2 sm:p-10"
        >
          <Field label="Full name *" name="name" error={fe.name}>
            <input id="name" name="name" required autoComplete="name" className="field" {...aria("name")} />
          </Field>
          <Field label="Company" name="company" error={fe.company}>
            <input id="company" name="company" autoComplete="organization" className="field" />
          </Field>
          <Field label="Email *" name="email" error={fe.email}>
            <input id="email" name="email" type="email" required autoComplete="email" className="field" {...aria("email")} />
          </Field>
          <Field label="Phone / WhatsApp *" name="phone" error={fe.phone}>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+234" className="field" {...aria("phone")} />
          </Field>

          {type === "quote" ? (
            <>
              <Field label="Service required" name="service">
                <select id="service" name="service" className="field" ref={serviceRef} defaultValue="">
                  <option value="">Select a service…</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Multiple / integrated contract">Multiple / integrated contract</option>
                </select>
              </Field>
              <Field label="Timeline" name="timeline">
                <select id="timeline" name="timeline" className="field" defaultValue="">
                  <option value="">Select…</option>
                  <option>Emergency — now</option>
                  <option>Within 2 weeks</option>
                  <option>Within 1–3 months</option>
                  <option>Planning / budgeting</option>
                </select>
              </Field>
              <Field label="Site location (city / area)" name="location" className="sm:col-span-2">
                <input id="location" name="location" placeholder="e.g. Victoria Island, Lagos" className="field" />
              </Field>
            </>
          ) : (
            <Field label="Subject" name="subject" className="sm:col-span-2">
              <select id="subject" name="subject" className="field" ref={subjectRef} defaultValue="">
                <option value="">General enquiry</option>
                <option>Existing contract / support</option>
                <option>Supplier or partnership</option>
                <option>Careers</option>
                <option>Media</option>
              </select>
            </Field>
          )}

          <Field
            label={type === "quote" ? "Describe your requirement *" : "Message *"}
            name="message"
            error={fe.message}
            className="sm:col-span-2"
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              placeholder={type === "quote" ? "Equipment, capacity (kVA/kW), number of sites, current issues…" : ""}
              className="field resize-y"
              {...aria("message")}
            />
          </Field>

          {/* Honeypot */}
          <div className="hidden" aria-hidden>
            <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 text-sm text-steel-600">
              <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 accent-amber" />
              <span>
                I agree that Mokaliki may use these details to respond to my enquiry, as described in the{" "}
                <Link href="/privacy" className="underline">privacy policy</Link>.
              </span>
            </label>
            {fe.consent && <p className="mt-1.5 text-[13px] text-red-600">{fe.consent}</p>}
          </div>

          {status.state === "error" && status.error && (
            <p role="alert" className="border-l-2 border-red-600 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">{status.error}</p>
          )}

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" disabled={status.state === "sending"} className="btn-primary disabled:opacity-60">
              {status.state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {type === "quote" ? "Submit quote request" : "Send message"}
              {status.state !== "sending" && <ArrowRight className="h-4 w-4" />}
            </button>
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-steel-700 hover:text-ink">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Prefer WhatsApp?
            </a>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
