import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, GraduationCap, Check } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HeroSlideshow } from "@/components/site/HeroSlideshow";
import { features, steps, faqs } from "@/components/site/content";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageMeta } from "@/lib/academic/meta";
export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Adaptive Learning Intelligence",
      "Find your knowledge gaps, connect your university courses and follow a personalized, prerequisite-aware learning roadmap.",
    ),
  component: Landing,
});
function Landing() {
  return (
    <SiteLayout>
      <HeroSlideshow />
      <section className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-7 sm:px-8">
          <span className="flex items-center gap-3 text-sm font-semibold">
            <GraduationCap className="size-5 text-primary" />
            Built around your university journey
          </span>
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-muted-foreground">
            {["Engineering", "Business", "Humanities", "Social sciences"].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">Learning, with intention</p>
            <h2 className="mt-4 max-w-lg text-3xl font-semibold leading-tight sm:text-4xl">
              Don't just study more.
              <br />
              Learn what matters next.
            </h2>
          </div>
          <div>
            <p className="max-w-lg text-base leading-8 text-muted-foreground">
              A difficult concept rarely stands alone. PathPilot connects your knowledge, uncovers
              the foundations holding you back and turns your academic goals into a clear next step.
            </p>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/features">
                Meet your learning platform
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.slice(0, 3).map((f) => (
            <Link
              key={f.name}
              to={f.to}
              className="group rounded-lg border border-border bg-card p-7 transition hover:border-primary"
            >
              <div className="flex justify-between">
                <f.icon className="size-6 text-primary" />
                <ArrowUpRight className="size-5 text-muted-foreground transition group-hover:text-primary" />
              </div>
              <p className="mt-8 text-xs text-muted-foreground">{f.name}</p>
              <h3 className="mt-2 text-xl font-semibold">{f.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{f.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase text-primary">
                Your path, made personal
              </p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                From uncertainty to understanding.
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/how-it-works">
                How it works
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-9 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.title} className="border-t border-border pt-6">
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase text-primary">One connected workspace</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
            More than a study plan.
            <br />
            Your learning compass.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            Your profile connects every part of PathPilot. An assessment changes your mastery, gaps
            and roadmap together—not in separate silos.
          </p>
          <Button asChild className="mt-7">
            <Link to="/app">
              Explore your workspace
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="divide-y divide-border">
          {features.slice(3).map((f) => (
            <Link key={f.name} to={f.to} className="group flex items-start gap-4 py-5 first:pt-0">
              <f.icon className="mt-1 size-5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">{f.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{f.description}</p>
              </div>
              <ArrowUpRight className="mt-1 ml-auto size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
      <section className="border-t border-border">
        <div className="mx-auto grid max-w-7xl gap-9 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-xs font-semibold uppercase text-primary">
              Good questions. Clear answers.
            </p>
            <h2 className="mt-4 text-3xl font-semibold">A little more clarity.</h2>
          </div>
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem value={`q${i}`} key={f.question}>
                <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                <AccordionContent className="leading-7 text-muted-foreground">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 py-16 sm:px-8">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs">
              <Check className="size-4" />
              Your next step starts here
            </p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Own your learning journey.</h2>
          </div>
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-secondary">
            <Link to="/app/settings">
              Make PathPilot yours
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
