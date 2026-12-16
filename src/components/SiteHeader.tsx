"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "Home", href: "/", match: "exact" },
  { label: "Projects", href: "/#projects", match: "projects" },
  { label: "Archive", href: "/archive", match: "archive" },
  { label: "Skills", href: "/#skills", match: "skills" },
  { label: "About", href: "/#about", match: "about" },
  { label: "Contact", href: "/#contact", match: "contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-subtle bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
        {/* Left Brand Identity (matching referensi.jpeg) */}
        <Link
          href="/"
          className="group flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
        >
          <span className="font-marker text-2xl tracking-wide text-ink">
            {SITE_CONFIG.ownerName}
            <span className="text-lime">.</span>
          </span>
          <span className="mt-0.5 font-mono text-[10px] tracking-wider text-ink-muted">
            {SITE_CONFIG.roleLabel}
          </span>
        </Link>

        {/* Center Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.match === "exact"
                ? pathname === "/"
                : item.match === "archive"
                  ? pathname === "/archive"
                  : item.match === "projects"
                    ? pathname.startsWith("/projects")
                    : false;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-1.5 text-sm font-medium transition-colors hover:text-ink ${
                  isActive ? "text-ink" : "text-ink-secondary"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-0.5 left-0 h-[2.5px] rounded-full bg-lime"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle + Purple Pill CTA */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="hidden min-h-[38px] items-center gap-2 rounded-full bg-purple px-4 py-1.5 text-xs font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <span aria-hidden="true">→</span>
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-strong bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink md:hidden"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${menuOpen ? "bg-purple" : "bg-lime"}`}
            />
            <span>{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-subtle bg-panel md:hidden"
        >
          <nav aria-label="Mobile navigation" className="divide-y divide-subtle">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpenPath(null)}
                className="flex min-h-[48px] items-center justify-between px-5 py-3 text-base font-medium text-ink transition-colors hover:bg-card"
              >
                <span>{item.label}</span>
                <span aria-hidden="true" className="text-lime-text">
                  →
                </span>
              </Link>
            ))}
          </nav>
          <div className="border-t border-subtle bg-card px-5 py-3">
            <Link
              href="/#contact"
              onClick={() => setOpenPath(null)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-purple px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>Let&apos;s Talk</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
