import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";
import { AdminPanel } from "@/components/admin/AdminPanel";

export const metadata: Metadata = {
  title: `Admin — ${SITE_CONFIG.shortMark}`,
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="min-h-screen bg-canvas zine-dot-bg">
      <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-6 lg:px-10">
        <p className="font-mono text-xs uppercase tracking-widest text-purple">
          ADMIN // PROJECT MANAGER
        </p>
        <h1 className="mt-2 font-marker text-4xl tracking-wide text-ink sm:text-5xl">
          Manage Projects
        </h1>
        <div className="mt-8">
          <AdminPanel apiUrl={process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? ""} />
        </div>
      </div>
    </section>
  );
}
