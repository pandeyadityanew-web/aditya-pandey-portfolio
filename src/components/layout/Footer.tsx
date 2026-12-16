import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/content/site";
import { SignalDot } from "@/components/ui/SignalDot";
import { SketchArrow } from "@/components/ui/SketchAnnotation";
import BlurText from "@/components/ui/blur-text";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-ink py-20 text-paper sm:py-28"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-pale-yellow">
              <SignalDot live size="xs" />
              <span>06 // CONTACT</span>
            </div>

            <h2 className="font-sans text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-paper sm:text-6xl lg:text-7xl">
              <BlurText
                text="Got an interesting problem? Let's build."
                effect="blur"
                animateBy="words"
                direction="bottom"
                staggerFrom="start"
                trigger="view"
                delay={75}
                stepDuration={0.35}
                blur={8}
                distance={22}
                loop={false}
              />
            </h2>

            <div className="mt-6 flex items-center gap-3">
              <SketchArrow className="h-8 w-16 text-signal" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-sm tracking-[0.04em] text-paper underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-pale-yellow sm:text-base"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-paper/25 px-4 py-2 font-mono text-xs uppercase text-paper transition-colors hover:border-pale-yellow hover:text-pale-yellow"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-paper/25 px-4 py-2 font-mono text-xs uppercase text-paper transition-colors hover:border-pale-yellow hover:text-pale-yellow"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 bg-signal px-4 py-2 font-mono text-xs font-medium uppercase text-paper transition-colors hover:bg-pale-yellow hover:text-ink"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-paper/25 px-4 py-2 font-mono text-xs uppercase text-paper/85 transition-colors hover:border-signal hover:text-signal"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-paper/25 px-4 py-2 font-mono text-xs uppercase text-paper/85 transition-colors hover:border-soft-green hover:text-soft-green"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase text-pale-yellow underline underline-offset-4"
              >
                Download Resume ↗
              </a>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-[11px] tracking-[0.12em] uppercase text-paper/55">
          <span>
            {siteConfig.name} — {siteConfig.roleLine}
          </span>
          <span>{siteConfig.location}</span>
        </div>
      </div>
    </footer>
  );
}
