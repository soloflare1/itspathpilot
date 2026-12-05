import { createFileRoute, Link } from "@tanstack/react-router";
import { useAcademicLearner } from "@/lib/academic/store";
import { catalog } from "@/lib/academic/catalog";
import { topicById } from "@/lib/academic/engine";
import { pageMeta } from "@/lib/academic/meta";
import { PageHeading, SectionTitle, ProgressBar, TopicRows, Empty } from "@/components/academic/ui";
export const Route = createFileRoute("/app/analytics")({
  head: () =>
    pageMeta(
      "Learning Analytics",
      "Explore your enrolled-course mastery, concept strengths and locally recorded assessment evidence.",
    ),
  component: Analytics,
});
function Analytics() {
  const l = useAcademicLearner();
  const ranked = [...l.topics].sort(
    (a, b) => (l.profile.mastery[b.id] ?? 0) - (l.profile.mastery[a.id] ?? 0),
  );
  return (
    <>
      <PageHeading
        title="Learning Analytics"
        description="Your course mastery, concept strengths and assessment evidence—all in one view."
      />
      <div className="mb-10 grid grid-cols-2 gap-6 border-y border-border py-7 sm:grid-cols-4">
        {[
          ["Overall mastery", `${l.dna.overall}%`],
          ["Courses enrolled", l.courses.length],
          ["Concepts mastered", l.dna.distribution.mastered],
          ["Assessments recorded", l.history.length],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-3 font-display text-3xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <SectionTitle title="Course mastery" />
          <div className="divide-y divide-border">
            {l.dna.courses.map((c) => (
              <div key={c.courseId} className="py-5">
                <div className="mb-3 flex justify-between gap-4 text-sm">
                  <span>{l.courses.find((x) => x.id === c.courseId)?.title}</span>
                  <span className="text-primary">{c.mastery}%</span>
                </div>
                <ProgressBar value={c.mastery} />
              </div>
            ))}
          </div>
        </section>
        <section>
          <SectionTitle title="Assessment evidence" />
          {l.history.length ? (
            <div className="divide-y divide-border">
              {[...l.history].reverse().map((h) => (
                <div key={h.id} className="py-4">
                  <div className="flex justify-between gap-3 text-sm">
                    <span>{catalog.assessments.find((a) => a.id === h.assessmentId)?.title}</span>
                    <span className="shrink-0 text-primary">
                      {h.score}/{h.total}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {new Date(h.date).toLocaleDateString("en-GB")}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <Empty>
              No assessment evidence yet.
              <Link to="/app/assessments" className="mt-4 block text-primary">
                Take a course diagnostic ↗
              </Link>
            </Empty>
          )}
        </section>
        <section>
          <SectionTitle title="Strongest concepts" />
          <TopicRows ids={ranked.slice(0, 4).map((t) => t.id)} />
        </section>
        <section>
          <SectionTitle title="Foundations to strengthen" />
          <TopicRows
            ids={ranked
              .slice(-4)
              .reverse()
              .map((t) => t.id)}
          />
        </section>
      </div>
      <section className="mt-10 border-t border-border pt-7">
        <SectionTitle title="Your learning goals" />
        {l.profile.goalIds.length ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {l.profile.goalIds.map((id) => (
              <div key={id}>
                <div className="mb-3 flex justify-between gap-4 text-sm">
                  <span>{topicById(catalog, id).title}</span>
                  <span>{l.profile.mastery[id] ?? 0}%</span>
                </div>
                <ProgressBar value={l.profile.mastery[id] ?? 0} />
              </div>
            ))}
          </div>
        ) : (
          <Link to="/app/settings" className="text-sm text-primary">
            Choose your academic goals ↗
          </Link>
        )}
        <p className="mt-8 text-xs leading-6 text-muted-foreground">
          Starting mastery is illustrative. Assessment and practice evidence reflects your locally
          recorded actions, not verified academic credentials.
        </p>
      </section>
    </>
  );
}
