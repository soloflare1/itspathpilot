import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ChevronLeft, ClipboardCheck, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { catalog } from "@/lib/academic/catalog";
import { academicActions, useAcademicLearner } from "@/lib/academic/store";
import { topicById } from "@/lib/academic/engine";
import { pageMeta } from "@/lib/academic/meta";
import type { Assessment, AssessmentResult } from "@/lib/academic/types";
import { PageHeading, SectionTitle, ProgressBar, Empty } from "@/components/academic/ui";
export const Route = createFileRoute("/app/assessments")({
  head: () =>
    pageMeta(
      "Assessments",
      "Course diagnostics update your learner model, knowledge gaps and adaptive path.",
    ),
  component: AssessmentsPage,
});
function AssessmentsPage() {
  const l = useAcademicLearner();
  const [id, setId] = useState<string | null>(null);
  const selected = catalog.assessments.find(
    (a) => a.id === id && l.profile.courseIds.includes(a.courseId),
  );
  if (selected)
    return <Quiz key={`${l.profile.id}-${id}`} assessment={selected} close={() => setId(null)} />;
  return (
    <>
      <PageHeading
        title="Assessments"
        description="Check concept-level understanding. Your results update mastery and recalculate your learning path."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {catalog.assessments
          .filter((a) => l.profile.courseIds.includes(a.courseId))
          .map((a) => (
            <section key={a.id} className="rounded-lg border border-border bg-surface p-6">
              <ClipboardCheck className="size-6 text-primary" />
              <p className="mt-5 text-xs text-muted-foreground">
                {l.courses.find((c) => c.id === a.courseId)?.code}
              </p>
              <h2 className="mt-2 text-lg font-semibold">{a.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                {a.questions.length} questions · {Math.max(3, a.questions.length)} minutes · course
                diagnostic
              </p>
              <Button onClick={() => setId(a.id)} className="mt-6">
                Start assessment
                <ArrowRight />
              </Button>
            </section>
          ))}
      </div>
      <section className="mt-9">
        <SectionTitle title="Your assessment history" />
        {l.history.length ? (
          [...l.history].reverse().map((h) => (
            <div
              key={h.id}
              className="flex justify-between gap-4 border-b border-border py-4 text-sm"
            >
              <span>{catalog.assessments.find((a) => a.id === h.assessmentId)?.title}</span>
              <span>
                {h.score}/{h.total}
              </span>
            </div>
          ))
        ) : (
          <Empty>No assessments recorded yet.</Empty>
        )}
      </section>
    </>
  );
}
function Quiz({ assessment: a, close }: { assessment: Assessment; close: () => void }) {
  const l = useAcademicLearner();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(a.questions.map(() => null));
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const q = a.questions[i];
  const answered = answers.filter((x) => x !== null).length;
  if (result)
    return (
      <>
        <PageHeading
          title="Assessment results"
          description={`${a.title} · Your learner model has been updated.`}
          action={
            <Button variant="outline" onClick={close}>
              All assessments
            </Button>
          }
        />
        <section className="mb-8 border-y border-border py-7">
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-display text-5xl font-semibold">
              {result.score}
              <span className="text-xl text-muted-foreground">/{result.total}</span>
            </span>
            <div>
              <h2 className="text-lg font-semibold">Evidence recorded. Path recalculated.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Mastery combines 40% previous evidence with 60% of this result.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {Object.entries(result.after).map(([id, value]) => (
              <div key={id} className="border-l-2 border-primary pl-4">
                <p className="text-xs text-muted-foreground">{topicById(catalog, id).title}</p>
                <p className="mt-2 text-lg">
                  <span className="text-muted-foreground">{result.before[id]}%</span> →{" "}
                  <span className="text-success">{value}%</span>
                </p>
              </div>
            ))}
          </div>
        </section>
        <div className="mb-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/app/roadmap">
              See updated roadmap
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/app">Updated dashboard</Link>
          </Button>
        </div>
        {l.next && (
          <p className="mb-7 text-sm">
            Recommended next:{" "}
            <span className="font-semibold text-primary">
              {topicById(catalog, l.next.topicId).title}
            </span>
            . {l.next.reason}
          </p>
        )}
        <SectionTitle title="Answer review" />
        <div className="divide-y divide-border">
          {a.questions.map((q, index) => (
            <div key={index} className="py-5">
              <p className="flex gap-3 text-sm font-semibold">
                <span className={answers[index] === q.answer ? "text-success" : "text-warning"}>
                  {answers[index] === q.answer ? "✓" : "×"}
                </span>
                {q.prompt}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Your answer: {q.options[answers[index] ?? -1] ?? "Unanswered"} · Correct:{" "}
                {q.options[q.answer]}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{q.explanation}</p>
            </div>
          ))}
        </div>
      </>
    );
  if (!q) return null;
  return (
    <>
      <PageHeading
        title={a.title}
        description={`Question ${i + 1} of ${a.questions.length} · ${answered} answered`}
        action={
          <Button variant="ghost" onClick={close}>
            Exit assessment
          </Button>
        }
      />
      <div className="mx-auto max-w-2xl rounded-lg border border-border bg-surface p-6 sm:p-8">
        <ProgressBar value={((i + 1) / a.questions.length) * 100} />
        <p className="mt-7 text-xs text-primary">{topicById(catalog, q.topicId).title}</p>
        <h2 className="mt-3 text-xl font-semibold leading-relaxed">{q.prompt}</h2>
        <fieldset className="mt-7 space-y-3">
          <legend className="sr-only">Choose your answer</legend>
          {q.options.map((option, index) => (
            <label
              key={option}
              className={`flex cursor-pointer items-center gap-3 rounded-md border p-4 text-sm ${answers[i] === index ? "border-primary bg-primary/10" : "border-border hover:bg-accent"}`}
            >
              <input
                type="radio"
                name={`question-${i}`}
                checked={answers[i] === index}
                onChange={() => setAnswers((prev) => prev.map((x, j) => (j === i ? index : x)))}
                className="accent-primary"
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
        <div className="mt-8 flex justify-between gap-3">
          <Button variant="ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
            <ChevronLeft />
            Previous
          </Button>
          {i === a.questions.length - 1 ? (
            <Button
              disabled={answered < a.questions.length}
              onClick={() => setResult(academicActions.submitAssessment(a.id, answers))}
            >
              <Check />
              Submit assessment
            </Button>
          ) : (
            <Button disabled={answers[i] === null} onClick={() => setI(i + 1)}>
              Next
              <ArrowRight />
            </Button>
          )}
        </div>
        {i === a.questions.length - 1 && answered < a.questions.length && (
          <p className="mt-4 text-xs text-muted-foreground">
            Answer every question before submitting.
          </p>
        )}
      </div>
    </>
  );
}
