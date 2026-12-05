import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { steps } from "@/components/site/content";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/academic/meta";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageMeta(
      "How PathPilot Works",
      "Choose your courses, assess your understanding and follow a prerequisite-aware roadmap with locally saved progress.",
    ),
  component: HowItWorks,
});
function HowItWorks() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="text-xs font-semibold uppercase text-primary">How it works</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          A clear starting point.
          <br />A purposeful next step.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
          Learning is not a straight line. Start with what you know, strengthen what you need and
          keep moving toward your goals.
        </p>
        <div className="mt-14 divide-y divide-border">
          {steps.map((s, i) => (
            <section key={s.title} className="grid gap-5 py-9 md:grid-cols-[100px_1fr_1fr]">
              <span className="font-display text-4xl text-primary">0{i + 1}</span>
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <div>
                <p className="text-sm leading-7 text-muted-foreground">{s.description}</p>
                <Button asChild variant="link" className="mt-4 px-0">
                  <Link
                    to={i === 0 ? "/app/settings" : i === 1 ? "/app/assessments" : "/app/roadmap"}
                  >
                    {i === 0
                      ? "Set up your profile"
                      : i === 1
                        ? "Take a diagnostic"
                        : "Explore your roadmap"}
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </section>
          ))}
        </div>
        <section className="mt-9 border-t border-border py-10">
          <h2 className="text-2xl font-semibold">Progress you can understand.</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-semibold">Prerequisites first</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Topics below 70% readiness can hold back dependent concepts. Your roadmap brings
                those foundations forward.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">Evidence over guesswork</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Diagnostics update topic mastery. Guided practice records self-reported
                understanding; assessments provide stronger evidence.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">A connected view</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Your Learning DNA, knowledge map and roadmap draw from the same profile, so a new
                result updates the whole picture.
              </p>
            </div>
          </div>
        </section>
        <p className="text-xs leading-6 text-muted-foreground">
          Starting profiles contain illustrative academic data. All progress stays on this device;
          there is no account or cross-device sync.
        </p>
      </main>
    </SiteLayout>
  );
}
