import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 sm:px-6 text-center space-y-6">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-[#E30613]">
          404 — Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#151515]">
          The requested page could not be located.
        </h1>
        <p className="text-sm sm:text-base text-[#626262] leading-relaxed">
          The URL may have changed or is no longer available. Return to the
          homepage or explore our services and contact pages.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E30613] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A8000C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-[#151515] transition-colors hover:border-[#E30613] hover:text-[#E30613]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
