import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-canvas zine-dot-bg">
      <div className="mx-auto max-w-[1360px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="max-w-2xl rounded-3xl border border-strong bg-panel p-8 zine-panel-shadow sm:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-purple">
            ERROR // 404
          </p>
          <h1 className="mt-3 font-marker text-3xl tracking-wide text-ink sm:text-4xl">
            Dossier Not Found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            The requested project record or route does not exist in the current
            index. Return to the main archive to browse documented works.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/archive"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-lime px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-lime-ink"
            >
              <span>Open Archive</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-full border border-purple px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink hover:bg-purple hover:text-white"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
