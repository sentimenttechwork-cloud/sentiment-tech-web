import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

export function AudienceSplitCTA() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Left Panel: Startups & Growing Teams */}
      <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-[#F7F8FA] p-8 sm:p-12 flex flex-col justify-between min-h-[300px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 214, 217, 0.7) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 space-y-4">
          <span className="inline-block rounded-full border border-neutral-300 bg-white px-3 py-1 text-xs font-semibold text-[#151515]">
            For Startups &amp; Founders
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#151515] leading-[1.18]">
            Launch Scalable Products
            <br />
            With Confidence
          </h3>
          <p className="text-sm sm:text-base text-[#626262] max-w-md leading-relaxed">
            Turn product concepts into fast, well-structured web and mobile
            applications ready for real customers.
          </p>
        </div>

        <div className="relative z-10 pt-8">
          <MagneticButton>
            <Link
              href="/contact?service=Custom%20Software%20Development"
              className="group inline-flex items-center gap-2 rounded-full bg-[#151515] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E30613]"
            >
              <span>Discuss Your MVP</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MagneticButton>
        </div>
      </div>

      {/* Right Panel: SMEs & Enterprises */}
      <div className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-[#151515] text-white p-8 sm:p-12 flex flex-col justify-between min-h-[300px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-60 w-60 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(227, 6, 19, 0.28) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 space-y-4">
          <span className="inline-block rounded-full border border-[#E30613]/40 bg-[#E30613]/15 px-3 py-1 text-xs font-semibold text-[#FF3545]">
            For SMEs &amp; Enterprises
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-[1.18]">
            Modernize Systems &amp;
            <br />
            Automate Operations
          </h3>
          <p className="text-sm sm:text-base text-neutral-300 max-w-md leading-relaxed">
            Streamline internal workflows, integrate legacy databases, and
            deploy resilient cloud and BI infrastructure.
          </p>
        </div>

        <div className="relative z-10 pt-8">
          <MagneticButton>
            <Link
              href="/contact?service=IT%20Consulting%20%26%20Business%20Automation"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F7F8FA] px-6 py-3 text-sm font-semibold text-[#151515] transition-colors hover:bg-[#E30613] hover:text-white"
            >
              <span>Schedule Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
