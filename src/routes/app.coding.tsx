import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { catalog, codingProblems } from "@/lib/academic/catalog";
import { academicActions, useAcademicLearner } from "@/lib/academic/store";
import { pageMeta } from "@/lib/academic/meta";
import { PageHeading, fieldClass, Empty } from "@/components/academic/ui";
import type { Language } from "@/lib/academic/types";
export const Route = createFileRoute("/app/coding")({
  head: () =>
    pageMeta(
      "Coding Mentor",
      "Programming practice with progressive hints and guided concept explanations.",
    ),
  component: CodingMentor,
});
function CodingMentor() {
  const l = useAcademicLearner();
  const [id, setId] = useState("push-front");
  const [language, setLanguage] = useState<Language>("C++");
  if (!l.tools.includes("coding"))
    return (
      <>
        <PageHeading title="Coding Mentor" description="Specialized programming practice" />
        <Empty>This tool is available when you enrol in a programming course.</Empty>
      </>
    );
  const available = codingProblems.filter(
    (p) => l.topics.some((t) => t.id === p.topicId) && p.code[language],
  );
  const p = available.find((p) => p.id === id) ?? available[0];
  if (!p) return null;
  const code = p.code[language];
  const progress = l.coding[p.id] ?? { hints: 0, explained: false, understood: false };
  return (
    <>
      <PageHeading
        title="Coding Mentor"
        description="Programming exercises, progressive hints and guided explanations. Code is saved locally, not executed."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <label className="text-xs">
          Language
          <select
            className={fieldClass}
            value={language}
            onChange={(e) => {
              const value = e.target.value;
              if (value === "C" || value === "C++" || value === "Python" || value === "Java")
                setLanguage(value);
            }}
          >
            {[...new Set(l.courses.flatMap((c) => c.languages))].map((lang) => (
              <option key={lang}>{lang}</option>
            ))}
          </select>
        </label>
        <label className="text-xs">
          Exercise
          <select className={fieldClass} value={p.id} onChange={(e) => setId(e.target.value)}>
            {available.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <h2 className="text-xl font-semibold">{p.title}</h2>
      <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
      <p className="mt-4 text-xs">
        Input: {p.sampleInput}
        <br />
        Output: {p.sampleOutput}
      </p>
      <textarea
        aria-label="Code draft"
        className={`${fieldClass} mt-6 min-h-56 font-mono`}
        value={l.drafts[`${p.id}-${language}`] ?? code?.starter ?? ""}
        onChange={(e) => academicActions.saveDraft(`${p.id}-${language}`, e.target.value)}
      />
      <div className="mt-5 flex flex-wrap gap-3">
        <Button
          variant="outline"
          disabled={progress.hints >= p.hints.length}
          onClick={() => academicActions.hint(p.id)}
        >
          Next hint ({progress.hints}/3)
        </Button>
        <Button variant="outline" onClick={() => academicActions.explain(p.id)}>
          Show explanation
        </Button>
      </div>
      {p.hints.slice(0, progress.hints).map((hint, i) => (
        <p key={hint} className="mt-4 border-l-2 border-primary pl-4 text-sm">
          Hint {i + 1}: {hint}
        </p>
      ))}
      {progress.explained && (
        <section className="mt-6 border-t border-border pt-5">
          <p className="text-sm leading-relaxed text-muted-foreground">{p.explanation}</p>
          <pre className="mt-4 overflow-auto rounded-md bg-surface p-4 text-xs">
            {code?.solution}
          </pre>
          <Button
            className="mt-4"
            disabled={progress.understood}
            onClick={() => academicActions.understood(p.id, p.topicId)}
          >
            {progress.understood ? "Reflection recorded" : "I understand this concept"}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            Self-reported understanding adds 4 points once per exercise. Complete an assessment to
            check your skills.
          </p>
        </section>
      )}
    </>
  );
}
