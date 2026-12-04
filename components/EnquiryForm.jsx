"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, MessageCircle, Loader2 } from "lucide-react";

export const ENQUIRY_EMAIL = "info@shriganeshpolymer.in";
export const WHATSAPP_URL = "https://wa.me/919818058610";
export const PRODUCT_OPTIONS = ["PC Granules", "PC FR Grade", "PC Extrusion Grade", "ABS Granules", "PBT Glass Filled", "Other"];

// Web3Forms — the access key is a public key by design (it only lets forms send mail to the inbox set
// in the Web3Forms dashboard), so it is fine in client code.
const WEB3FORMS_KEY = "38158086-beb9-4be2-86b7-2b540bf596c7";
export const THANK_YOU_PATH = "/thank-you/";

// Sends the form to Web3Forms in the background (no redirect to their page). Resolves on success, throws otherwise.
export async function sendEnquiry(form, source) {
  const f = new FormData(form);
  if (f.get("botcheck")) return; // honeypot filled → bot, silently drop
  f.delete("botcheck");
  f.append("access_key", WEB3FORMS_KEY);
  f.append("subject", `New enquiry – ${f.get("product") || "Website"} – ${f.get("name")}`);
  f.append("from_name", "Shri Ganesh Polymer Website");
  f.append("form", source);
  f.append("page", window.location.href);
  if (f.get("email")) f.append("replyto", f.get("email"));

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: f,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || "Could not send your enquiry.");
}

// Shared submit logic for every enquiry form: sending state, error message, then the thank-you page.
export function useEnquirySubmit(source, onSuccess) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      await sendEnquiry(e.currentTarget, source);
      onSuccess?.();
      router.push(THANK_YOU_PATH);
    } catch (err) {
      console.error("[enquiry] Web3Forms submit failed:", err?.message || err);
      setError("Sorry, your enquiry could not be sent. Please try again, or call / WhatsApp us on +91 98180 58610.");
      setSending(false);
    }
  };
  return { onSubmit, sending, error };
}

// Hidden spam trap — real visitors never see or fill it.
export function Honeypot() {
  return <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />;
}

export function FormError({ error, className = "" }) {
  if (!error) return null;
  return (
    <p role="alert" className={`rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200 ${className}`}>
      {error}
    </p>
  );
}

const field =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#1e5eff] focus:bg-white focus:ring-4 focus:ring-[#1e5eff]/10";
const label = "mb-1.5 block text-xs font-semibold text-slate-600";

export default function EnquiryForm({ source = "Contact form" }) {
  const { onSubmit, sending, error } = useEnquirySubmit(source);

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Honeypot />
      <div>
        <label htmlFor="eq-name" className={label}>Full name *</label>
        <input id="eq-name" required name="name" autoComplete="name" placeholder="Your name" className={field} />
      </div>
      <div>
        <label htmlFor="eq-company" className={label}>Company</label>
        <input id="eq-company" name="company" autoComplete="organization" placeholder="Company name" className={field} />
      </div>
      <div>
        <label htmlFor="eq-phone" className={label}>Phone *</label>
        <input id="eq-phone" required name="phone" type="tel" autoComplete="tel" placeholder="+91" className={field} />
      </div>
      <div>
        <label htmlFor="eq-email" className={label}>Email</label>
        <input id="eq-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" className={field} />
      </div>
      <div>
        <label htmlFor="eq-product" className={label}>Product</label>
        <select id="eq-product" name="product" defaultValue={PRODUCT_OPTIONS[0]} className={field}>
          {PRODUCT_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="eq-qty" className={label}>Approx. quantity</label>
        <input id="eq-qty" name="quantity" placeholder="e.g. 2 MT / month" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="eq-msg" className={label}>Requirement *</label>
        <textarea
          id="eq-msg"
          required
          name="message"
          rows={5}
          placeholder="Grade, colour, application and any specification you need"
          className={field}
        />
      </div>
      <FormError error={error} className="sm:col-span-2" />
      <div className="grid grid-cols-2 gap-2.5 sm:col-span-2 sm:flex sm:gap-3">
        <button disabled={sending} className="inline-flex disabled:cursor-wait disabled:opacity-70 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#0b1f4d] px-3 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0b1f4d]/25 transition hover:bg-[#123a8f] sm:px-7 sm:text-base">
          {sending ? (
            <>Sending… <Loader2 className="h-4 w-4 shrink-0 animate-spin" /></>
          ) : (
            <>Send Enquiry <Send className="h-4 w-4 shrink-0" /></>
          )}
        </button>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#25d366] px-3 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#25d366]/25 transition hover:brightness-105 sm:px-7 sm:text-base"
        >
          <MessageCircle className="h-4 w-4 shrink-0" /> WhatsApp
        </a>
      </div>
    </form>
  );
}
