import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Hero Section */}
      <section className="rounded-xl border border-border bg-card p-8 text-card-foreground md:p-14">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Stream Anywhere
        </span>
        <h1 className="mt-2 text-3xl font-bold md:text-5xl">
          Unlimited movies, one simple place.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Watch top-rated films anytime on any device. Cancel whenever you want.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/signup"
            className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-border bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground hover:bg-muted"
          >
            Log In
          </Link>
        </div>
      </section>

      {/* Visual Movie Cards Design */}
      <section className="mt-12">
        <h2 className="mb-5 text-lg font-semibold text-foreground">
          Trending Now
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {/* Card 1 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              HD
            </span>
            <img
                src="/goyo.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Goyo
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              4K
            </span>
              <img
                src="/lie.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Love the way you lie
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              New
            </span>
              <img
                src="/luna.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Heneral Luna
            </div>
          </div>

          {/* Card 4 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              4K
            </span>
              <img
                src="/mgb.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Meet, Greet & bye
            </div>
          </div>

          {/* Card 5 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              HD
            </span>
              <img
                src="/ngo.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Love ngo
            </div>
          </div>

          {/* Card 6 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              Top 10
            </span>
              <img
                src="/pangarap.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Ang pangarap kong holdap
            </div>
          </div>

          {/* Card 7 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <span className="absolute rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              4K
            </span>
              <img
                src="/patay.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              Patay na si Hesus
            </div>
          </div>

          {/* Card 8 */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-border bg-card  text-card-foreground hover:border-ring">
            <Link href="/watch/1"className="">

            <span className="absolute rounded bg-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground">
              HD
            </span>
              <img
                src="/valid.png"
                alt="Movie poster"
                className="h-full w-full object-cover"/>
            <div className="absolute inset-x-0 bottom-0 bg-muted p-4">
              2 Valid ID's
            </div>
          </Link>
          </div>
        </div>
      </section>
    </div>
  );
}