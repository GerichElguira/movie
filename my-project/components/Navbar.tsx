import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-border bg-card text-card-foreground">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-primary">
          Jolyflix
        </Link>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Log In
          </Link>
          <Link
            href="/signup"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-accent hover:text-accent-foreground"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}