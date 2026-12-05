import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, BookOpen, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { catalog } from "@/lib/academic/catalog";
import { academicActions, useAcademicLearner } from "@/lib/academic/store";
import { topicById } from "@/lib/academic/engine";
import { pageMeta } from "@/lib/academic/meta";
import { PageHeading, SectionTitle, fieldClass } from "@/components/academic/ui";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
export const Route = createFileRoute("/app/assistant")({
  head: () =>
    pageMeta(
      "University Course Assistant",
      "Explore curated course explanations with referenced lecture pages and follow-up concepts.",
    ),
  component: CourseAssistant,
});
function CourseAssistant() {
  const l = useAcademicLearner();
  const [courseId, setCourseId] = useState("ds");
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [answerId, setAnswerId] = useState("");
  const [citation, setCitation] = useState<{ documentId: string; page: number } | null>(null);
  const course = l.courses.find((c) => c.id === courseId) ?? l.courses[0];
  const available = catalog.answers.filter((a) => a.courseId === course?.id);
  const matched = search
    ? available.filter((a) =>
        search
          .toLowerCase()
          .split(/\s+/)
          .filter((w) => w.length > 3)
          .some((w) => `${a.question} ${a.answer}`.toLowerCase().includes(w)),
      )
    : available;
  const answer = available.find((a) => a.id === answerId);
  const document = catalog.documents.find((d) => d.id === citation?.documentId);
  const page = document?.pages.find((p) => p.page === citation?.page);
  return (
    <>
      <PageHeading
        title="Course Assistant"
        description="Course-specific explanations, connected concepts and referenced academic notes."
        action={
          <label className="min-w-48 text-xs text-muted-foreground">
            Active course
            <select
              aria-label="Assistant course"
              className={fieldClass}
              value={course?.id ?? ""}
              onChange={(e) => {
                setCourseId(e.target.value);
                setAnswerId("");
                setSearch("");
                setQuery("");
              }}
            >
              {l.courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
        }
      />
      <p className="mb-7 border-l-2 border-warning pl-3 text-xs text-muted-foreground">
        Curated explanations · illustrative lecture references · stored on this device
      </p>
      <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
        <section>
          <SectionTitle title="Course questions" />
          <form
            className="mb-5 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSearch(query);
              setAnswerId("");
            }}
          >
            <input
              aria-label="Course question"
              placeholder="Search a concept or question"
              className={`${fieldClass} mt-0 min-w-0`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button
              type="submit"
              variant="outline"
              size="icon"
              className="mt-0 h-10 w-10 shrink-0"
              aria-label="Search course questions"
            >
              <Search />
            </Button>
          </form>
          <div className="space-y-1">
            {matched.length ? (
              matched.map((a) => (
                <Button
                  key={a.id}
                  variant={answerId === a.id ? "secondary" : "ghost"}
                  className="h-auto w-full justify-start whitespace-normal px-3 py-3 text-left text-xs leading-relaxed"
                  onClick={() => {
                    setAnswerId(a.id);
                    academicActions.ask(a.question);
                  }}
                >
                  {a.question}
                </Button>
              ))
            ) : (
              <div className="py-5 text-sm text-muted-foreground">
                No available answer matches this question.
                <Button
                  variant="link"
                  className="mt-2 px-0"
                  onClick={() => {
                    setSearch("");
                    setQuery("");
                  }}
                >
                  Browse available questions
                </Button>
              </div>
            )}
          </div>
          <section className="mt-8 border-t border-border pt-5">
            <SectionTitle title="Lecture library" />
            {catalog.documents
              .filter((d) => d.courseId === course?.id)
              .map((d) => (
                <Button
                  key={d.id}
                  variant="ghost"
                  className="h-auto w-full justify-start whitespace-normal px-0 py-3 text-left text-xs"
                  onClick={() => setCitation({ documentId: d.id, page: d.pages[0]?.page ?? 1 })}
                >
                  <BookOpen className="shrink-0 text-primary" />
                  {d.title}
                </Button>
              ))}
          </section>
        </section>
        <section className="min-w-0 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {answer ? (
            <>
              <span className="text-xs text-primary">
                {course?.code} · Curated academic explanation
              </span>
              <h2 className="mt-3 text-xl font-semibold leading-relaxed">{answer.question}</h2>
              <p className="mt-6 text-sm leading-7 text-muted-foreground">{answer.answer}</p>
              <div className="mt-8">
                <SectionTitle title="Referenced lecture notes" />
                {answer.citations.map((c) => {
                  const d = catalog.documents.find((d) => d.id === c.documentId);
                  const p = d?.pages.find((p) => p.page === c.page);
                  return (
                    <div
                      key={`${c.documentId}-${c.page}`}
                      className="border-l-2 border-primary pl-4"
                    >
                      <Button
                        variant="link"
                        className="h-auto whitespace-normal px-0 py-2 text-left text-xs"
                        onClick={() => setCitation(c)}
                      >
                        {d?.title} · page {c.page}
                        <ArrowUpRight />
                      </Button>
                      <p className="mb-5 mt-1 text-xs leading-relaxed text-muted-foreground">
                        {p?.text}
                      </p>
                    </div>
                  );
                })}
              </div>
              <SectionTitle title="Related concepts & follow-up topics" />
              <div className="flex flex-wrap gap-2">
                {answer.related
                  .filter((id) => l.topics.some((t) => t.id === id))
                  .map((id) => (
                    <Button key={id} asChild variant="outline" size="sm">
                      <Link to="/app/map" search={{ topic: id }}>
                        {topicById(catalog, id).title}
                        <ArrowUpRight />
                      </Link>
                    </Button>
                  ))}
              </div>
            </>
          ) : (
            <div className="py-16">
              <BookOpen className="size-9 text-primary" />
              <h2 className="mt-5 text-xl font-semibold">{course?.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                {available.length} curated explanations ·{" "}
                {catalog.documents.filter((d) => d.courseId === course?.id).length} referenced
                lecture documents
              </p>
            </div>
          )}
        </section>
      </div>
      <Dialog
        open={!!citation}
        onOpenChange={(open) => {
          if (!open) setCitation(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{document?.title}</DialogTitle>
            <DialogDescription>
              Illustrative lecture notes · page {citation?.page}
            </DialogDescription>
          </DialogHeader>
          {document?.pages.map((p) => (
            <Button
              key={p.page}
              variant={p.page === citation?.page ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setCitation({ documentId: document.id, page: p.page })}
            >
              Page {p.page} · {p.heading}
            </Button>
          ))}
          <h3 className="mt-3 font-semibold">{page?.heading}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{page?.text}</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
