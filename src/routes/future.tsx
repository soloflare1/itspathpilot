import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, FileSearch, RefreshCw, Users } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { pageMeta } from "@/lib/academic/meta";
export const Route = createFileRoute("/future")({
  head: () =>
    pageMeta(
      "What's Next for PathPilot",
      "Explore PathPilot's future direction: AI-assisted tutoring, connected course materials and collaborative learning. These services are not currently connected.",
    ),
  component: Future,
});
const ideas = [
  {
    icon: Sparkles,
    title: "AI-assisted tutoring",
    text: "More personal explanations, deeper follow-up questions and guidance that adapts to the learner's misconceptions.",
  },
  {
    icon: FileSearch,
    title: "Your course materials, connected",
    text: "Bring academic materials into your learning journey with trustworthy references to the original sources.",
  },
  {
    icon: RefreshCw,
    title: "A journey across devices",
    text: "Continue your academic progress wherever you study, with secure accounts and intentional privacy controls.",
  },
  {
    icon: Users,
    title: "Learning together",
    text: "Move from suggested study partners to meaningful academic collaboration, with thoughtful safety and communication tools.",
  },
];
function Future() {
  return (
    <SiteLayout>
      <main className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="text-xs font-semibold uppercase text-primary">Looking ahead</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          The next chapter
          <br />
          of connected learning.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
          Our direction is simple: make learning more personal, more connected and easier to act on.
        </p>
        <div className="mt-12 border-l-2 border-primary bg-surface p-5">
          <h2 className="text-sm font-semibold">Future direction, not available services</h2>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Today, PathPilot works entirely in your browser with curated content and local learning
            rules. The capabilities below are future concepts; no live AI, uploaded-document
            processing, cloud accounts or messaging are connected.
          </p>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {ideas.map((i) => (
            <section key={i.title} className="border-t border-border pt-7">
              <i.icon className="size-6 text-primary" />
              <h2 className="mt-5 text-xl font-semibold">{i.title}</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">{i.text}</p>
            </section>
          ))}
        </div>
      </main>
    </SiteLayout>
  );
}
