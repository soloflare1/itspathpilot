import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/pp/Logo";
import { Button } from "@/components/ui/button";
const links = [
  { label: "Home", to: "/" },
  { label: "The platform", to: "/features" },
  { label: "How it works", to: "/how-it-works" },
  { label: "What's next", to: "/future" },
] as const;
export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Logo />
          <nav
            aria-label="Website navigation"
            className="hidden items-center gap-8 text-sm md:flex"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: true }}
                className="text-muted-foreground transition hover:text-primary"
                activeProps={{ className: "text-primary font-semibold" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link to="/app">
                My workspace
                <ArrowUpRight />
              </Link>
            </Button>
            <Button
              size="icon"
              variant="ghost"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="md:hidden"
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            aria-label="Mobile website navigation"
            className="border-t border-border px-5 pb-5 md:hidden"
          >
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm"
              >
                {l.label}
              </Link>
            ))}
            <Button asChild className="mt-2 w-full">
              <Link to="/app">
                My workspace
                <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        )}
      </header>
      {children}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
              Find Your Gaps. Follow Your Path.
              <br />
              Own Your Future.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              {links.slice(1).map((l) => (
                <Link key={l.to} to={l.to} className="block hover:text-primary">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Your learning</h2>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <Link to="/app/assessments" className="block hover:text-primary">
                Assessments
              </Link>
              <Link to="/app/roadmap" className="block hover:text-primary">
                My roadmap
              </Link>
              <Link to="/app/settings" className="block hover:text-primary">
                Academic profile
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-border px-5 py-6 text-xs text-muted-foreground sm:px-8">
          <span>© 2026 PathPilot. Learn with direction.</span>
          <span>Device-local progress · Curated learning content</span>
        </div>
      </footer>
    </div>
  );
}
