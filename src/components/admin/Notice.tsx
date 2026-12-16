import type { ReactNode } from "react";

export function Notice({ tone, children }: { tone: "info" | "error" | "ok"; children: ReactNode }) {
  const color =
    tone === "error" ? "border-red-500/60 text-red-500" : tone === "ok" ? "border-lime text-ink" : "border-subtle text-ink-secondary";
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`mt-4 rounded-xl border bg-card px-4 py-3 text-sm ${color}`}>
      {children}
    </p>
  );
}
