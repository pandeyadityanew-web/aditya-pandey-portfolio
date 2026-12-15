import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { SignalDot } from "@/components/ui/SignalDot";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-bone/12 bg-ink text-bone"
    >
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-fog">
            <SignalDot live size="xs" />
            <span>PHASE 2 // RECOGNITION, SKILLS &amp; CONTACT IN PHASE 3</span>
          </div>
          <p className="text-lg font-medium tracking-tight text-bone">
            {siteConfig.name} — {siteConfig.roleLine}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs tracking-[0.08em] uppercase">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex min-h-[44px] items-center gap-1 text-bone/80 transition-colors hover:text-signal"
          >
            <span>Email</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-bone/80 transition-colors hover:text-signal"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-bone/80 transition-colors hover:text-signal"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
