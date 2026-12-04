import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, MessageCircle, Phone } from "lucide-react";
import { products } from "@/lib/products";

// Where every enquiry form lands after a successful Web3Forms submit. Kept out of search results
// and out of the sitemap; also a clean URL to track as a conversion (e.g. in Google Ads / GA4).
export const metadata = {
  title: "Thank You",
  description: "Thank you for your enquiry — the Shri Ganesh Polymer team will get back to you shortly.",
  alternates: { canonical: "/thank-you/" },
  robots: { index: false, follow: true },
};

export default function ThankYou() {
  return (
    <section className="relative overflow-hidden bg-[#f6f8fb] pb-20 pt-[calc(97px+3rem)] font-label md:pb-28 md:pt-[calc(137px+4rem)]">
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#7cc242]/20 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#1e5eff]/15 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white shadow-[0_20px_40px_-20px_rgba(76,175,39,0.6)] ring-1 ring-[#4caf27]/20">
          <CheckCircle2 className="h-11 w-11 text-[#4caf27]" />
        </span>
        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.3em] text-[#1e5eff]">Enquiry received</p>
        <h1 className="mt-4 font-display text-4xl font-medium leading-tight tracking-tight text-[#0b1530] sm:text-5xl">
          Thank you for reaching out!
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
          Your enquiry has been sent to our team. We will review your requirement and get back to you shortly with the right grade and a quotation.
        </p>

        <div className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm text-slate-600 ring-1 ring-slate-200">
          <Clock className="h-4 w-4 text-[#1e5eff]" />
          Need it urgently? Call or WhatsApp us directly.
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="tel:+919818058610"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0b1f4d] px-6 py-3.5 font-semibold text-white shadow-xl shadow-[#0b1f4d]/25 transition hover:bg-[#123a8f]"
          >
            <Phone className="h-4 w-4" /> +91 98180 58610
          </a>
          <a
            href="https://wa.me/919818058610"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-white shadow-lg shadow-[#25d366]/25 transition hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-800 transition hover:border-[#1e5eff] hover:text-[#1e5eff]"
          >
            Back to home
          </Link>
        </div>

        <div className="mt-14 border-t border-slate-200 pt-10">
          <p className="text-sm font-semibold text-slate-500">Meanwhile, explore our granules</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}/`}
                className="group flex items-center justify-between rounded-2xl bg-white px-5 py-4 text-left ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-25px_rgba(15,23,42,0.35)]"
              >
                <span>
                  <span className="block font-display text-xl font-semibold" style={{ color: p.accent }}>{p.code}</span>
                  <span className="block text-xs text-slate-500">{p.name}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#0b1f4d]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
