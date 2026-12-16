import Link from "next/link";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { SITE_CONFIG } from "@/data/site";
import { BrushUnderline, CurvedArrowDoodle } from "./DoodleAccents";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-subtle bg-canvas text-ink"
    >
      {/* Top CTA Banner matching referensi.jpeg */}
      <div className="relative mx-auto max-w-[1360px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Expressive slanted headline */}
          <div className="lg:col-span-5">
            <h2 className="-rotate-2 font-marker text-4xl leading-[0.98] tracking-wide text-ink sm:text-5xl">
              <span className="block">{SITE_CONFIG.contact.headlineTop}</span>
              <span className="block">{SITE_CONFIG.contact.headlineMid}</span>
              <span className="relative inline-block">
                {SITE_CONFIG.contact.headlineBottom}
                <BrushUnderline className="-bottom-3 left-0 mt-1 h-4 w-full text-lime" />
              </span>
            </h2>
          </div>

          {/* Copy + Action Pills */}
          <div className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-ink-secondary">
              {SITE_CONFIG.contact.subcopy}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-lime px-6 py-2.5 text-sm font-bold text-lime-ink transition-transform hover:-translate-y-0.5"
              >
                <span>Get In Touch</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-strong bg-panel px-5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-purple"
              >
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
            <p className="mt-3 font-mono text-[11px] text-ink-muted">
              [Placeholder contact — edit in src/data/site.ts]
            </p>
          </div>

          {/* Handwritten right margin doodle */}
          <div className="hidden flex-col items-end text-right lg:col-span-2 lg:flex">
            <p className="-rotate-6 font-hand text-xl leading-tight text-ink-secondary">
              Good Ideas
              <br />
              Start with a
              <br />
              Conversation
            </p>
            <CurvedArrowDoodle className="mt-2 h-8 w-10 text-lime-text" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-subtle bg-panel/70">
        <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-marker text-2xl text-ink">
                {SITE_CONFIG.ownerName}
                <span className="text-lime">.</span>
              </p>
              <p className="mt-1 font-hand text-lg text-ink-secondary">
                {SITE_CONFIG.contact.tagline}
              </p>
            </div>

            {/* Social icon links */}
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-subtle bg-card px-3.5 font-mono text-xs text-ink transition-colors hover:border-lime"
              >
                <SiGithub aria-hidden="true" className="h-4 w-4 text-ink" />
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-subtle bg-card px-3.5 font-mono text-xs text-ink transition-colors hover:border-purple"
              >
                <FaLinkedin aria-hidden="true" className="h-4 w-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Footer Nav + Tape Sticker */}
            <div className="flex flex-wrap items-center gap-6">
              <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs font-medium text-ink-secondary">
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
                <Link href="/#projects" className="hover:text-ink">
                  Projects
                </Link>
                <Link href="/archive" className="hover:text-ink">
                  Archive
                </Link>
                <Link href="/#about" className="hover:text-ink">
                  About
                </Link>
              </nav>

              <span className="hidden -rotate-3 rounded-sm bg-purple px-3 py-1.5 font-hand text-base font-bold text-white sm:inline-block">
                Keep Creating ♡
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 border-t border-subtle pt-5 font-mono text-[11px] text-ink-muted sm:flex-row">
            <p>
              © {currentYear} {SITE_CONFIG.contact.copyrightOwner}.
            </p>
            <p>Digital Project Archive · Built with Next.js &amp; TypeScript</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
