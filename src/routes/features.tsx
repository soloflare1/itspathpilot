import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { features } from "@/components/site/content";
import { pageMeta } from "@/lib/academic/meta";
export const Route = createFileRoute("/features")({
  head: () =>
    pageMeta(
      "The Learning Platform",
      "Explore PathPilot's connected knowledge maps, assessments, personalized roadmaps, course explanations and learning analytics.",
    ),
  component: Features,
});
function Features() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="text-xs font-semibold uppercase text-primary">The PathPilot platform</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          Everything connects.
          <br />
          Especially your learning.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
          A personal academic workspace that brings your courses, concept strengths and learning
          priorities into focus.
        </p>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {features.map((f) => (
            <Link
              key={f.name}
              to={f.to}
              className="group rounded-lg border border-border bg-card p-7 transition hover:border-primary"
            >
              <div className="flex justify-between">
                <f.icon className="size-6 text-primary" />
                <ArrowUpRight className="size-5 text-muted-foreground" />
              </div>
              <p className="mt-6 text-xs text-primary">{f.name}</p>
              <h2 className="mt-2 text-2xl font-semibold">{f.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                {f.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-primary">
                Open {f.name}
                <ArrowUpRight className="size-3" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-10 text-xs leading-6 text-muted-foreground">
          Learning content and study-partner profiles are illustrative. Your changes are saved
          locally. Coding Mentor provides guided practice without running code; Course Assistant
          uses curated explanations and illustrative references rather than live AI.
        </p>
      </main>
    </SiteLayout>
  );
}
