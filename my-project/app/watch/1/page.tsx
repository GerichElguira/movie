import Link from "next/link";

export default async function WatchPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          ← Back to Browse
        </Link>
        <span className="rounded bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
          Title #{id}
        </span>
      </div>

      {/* Video Player Design Box */}
      <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground">
        <div className="flex items-center justify-between">
          <span className="rounded bg-primary px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
            Preview Player
          </span>
          <span className="text-xs text-muted-foreground">4K • Stereo</span>
        </div>

        {/* Center Play Button Design */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground">
            <span className="ml-1 text-xl font-bold">▶</span>
          </div>
          <div className="mt-4 h-4 w-48 rounded bg-muted" />
          <div className="mt-2 h-2.5 w-32 rounded bg-muted" />
        </div>

        {/* Bottom Scrubber & Controls Design */}
        <div className="space-y-3">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 rounded-full bg-primary" />
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <span className="rounded border border-border bg-secondary px-2.5 py-1 font-medium text-secondary-foreground">
                Play
              </span>
              <span>00:42 / 02:14:00</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="rounded border border-border bg-muted px-2 py-1">
                CC
              </span>
              <span className="rounded border border-border bg-muted px-2 py-1">
                Full
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Info Skeleton Below Player */}
      <div className="mt-6 rounded-xl border border-border bg-card p-6 text-card-foreground">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="h-6 w-56 rounded bg-muted" />
            <div className="mt-2 flex gap-2">
              <span className="h-4 w-14 rounded bg-secondary" />
              <span className="h-4 w-16 rounded bg-secondary" />
              <span className="h-4 w-12 rounded bg-secondary" />
            </div>
          </div>

          <Link
            href="/signup"
            className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-accent hover:text-accent-foreground"
          >
            Watch Full HD
          </Link>
        </div>

        <div className="mt-5 space-y-2">
          <div className="h-3 w-full rounded bg-muted" />
          <div className="h-3 w-5/6 rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}