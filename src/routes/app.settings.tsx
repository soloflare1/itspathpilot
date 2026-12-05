import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Save, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { catalog } from "@/lib/academic/catalog";
import { academicActions, useAcademicLearner } from "@/lib/academic/store";
import { pageMeta } from "@/lib/academic/meta";
import type { StudentProfile } from "@/lib/academic/types";
import { PageHeading, SectionTitle, fieldClass } from "@/components/academic/ui";
export const Route = createFileRoute("/app/settings")({
  head: () =>
    pageMeta(
      "Academic Profile & Settings",
      "Choose your university, department, semester, courses, academic goals and learning preferences.",
    ),
  component: SettingsPage,
});
function SettingsPage() {
  const l = useAcademicLearner();
  return <ProfileForm key={l.profile.id} profile={l.profile} />;
}
function ProfileForm({ profile }: { profile: StudentProfile }) {
  const [draft, setDraft] = useState(profile);
  const [reset, setReset] = useState(false);
  const courses = catalog.courses.filter((c) => c.departmentId === draft.departmentId);
  const topics = catalog.topics.filter((t) =>
    courses.filter((c) => draft.courseIds.includes(c.id)).some((c) => c.topicIds.includes(t.id)),
  );
  const changeDepartment = (departmentId: string) => {
    const first = catalog.courses.find((c) => c.departmentId === departmentId);
    setDraft({
      ...draft,
      departmentId,
      programId: `${departmentId}-degree`,
      semester: first?.semester ?? 1,
      courseIds: first ? [first.id] : [],
      goalIds: first?.topicIds.slice(-1) ?? [],
      mastery: { ...draft.mastery },
    });
  };
  return (
    <>
      <PageHeading
        title="Academic profile"
        description="Your department and enrolled courses shape every part of your learning workspace."
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const mastery = { ...draft.mastery };
          topics.forEach((t) => {
            mastery[t.id] ??= t.prereqs.length ? 30 : 90;
          });
          academicActions.saveProfile({ ...draft, name: draft.name.trim(), mastery });
          toast.success("Academic profile saved · recommendations updated");
        }}
        className="max-w-5xl"
      >
        <div className="grid gap-8 md:grid-cols-2">
          <section>
            <SectionTitle title="University & program" />
            <label className="block text-xs text-muted-foreground">
              Student name
              <input
                required
                className={fieldClass}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </label>
            <label className="mt-5 block text-xs text-muted-foreground">
              University
              <select
                aria-label="University"
                className={fieldClass}
                value={draft.universityId}
                onChange={(e) => setDraft({ ...draft, universityId: e.target.value })}
              >
                {catalog.universities.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-5 block text-xs text-muted-foreground">
              Department
              <select
                aria-label="Department"
                className={fieldClass}
                value={draft.departmentId}
                onChange={(e) => changeDepartment(e.target.value)}
              >
                {[...new Set(catalog.departments.map((d) => d.faculty))].map((f) => (
                  <optgroup key={f} label={f}>
                    {catalog.departments
                      .filter((d) => d.faculty === f)
                      .map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="mt-5 block text-xs text-muted-foreground">
              Academic program
              <select
                aria-label="Academic program"
                className={fieldClass}
                value={draft.programId}
                onChange={(e) => setDraft({ ...draft, programId: e.target.value })}
              >
                {catalog.programs
                  .filter((p) => p.departmentId === draft.departmentId)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
              </select>
            </label>
            <label className="mt-5 block text-xs text-muted-foreground">
              Current semester
              <select
                aria-label="Current semester"
                className={fieldClass}
                value={draft.semester}
                onChange={(e) => setDraft({ ...draft, semester: Number(e.target.value) })}
              >
                {catalog.semesters.map((s) => (
                  <option key={s.id} value={s.number}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          </section>
          <section>
            <SectionTitle title="Enrolled courses" />
            <div className="divide-y divide-border">
              {courses.map((c) => (
                <label key={c.id} className="flex cursor-pointer items-start gap-3 py-4">
                  <input
                    type="checkbox"
                    checked={draft.courseIds.includes(c.id)}
                    onChange={(e) => {
                      const ids = e.target.checked
                        ? [...draft.courseIds, c.id]
                        : draft.courseIds.filter((id) => id !== c.id);
                      const valid = courses
                        .filter((c) => ids.includes(c.id))
                        .flatMap((c) => c.topicIds);
                      setDraft({
                        ...draft,
                        courseIds: ids,
                        goalIds: draft.goalIds.filter((id) => valid.includes(id)),
                      });
                    }}
                    className="mt-1 accent-primary"
                  />
                  <span>
                    <span className="block text-sm">{c.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {c.code} · offered semester {c.semester}
                    </span>
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Select current courses or earlier courses you want to revise.
            </p>
          </section>
        </div>
        <section className="mt-9 border-t border-border pt-7">
          <SectionTitle title="Learning goals" />
          <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => (
              <label key={t.id} className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={draft.goalIds.includes(t.id)}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      goalIds: e.target.checked
                        ? [...draft.goalIds, t.id]
                        : draft.goalIds.filter((id) => id !== t.id),
                    })
                  }
                  className="accent-primary"
                />
                {t.title}
              </label>
            ))}
          </div>
        </section>
        <section className="mt-9 border-t border-border pt-7">
          <SectionTitle title="Learning preferences" />
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs text-muted-foreground">
              Preferred learning method
              <select
                className={fieldClass}
                value={draft.method}
                onChange={(e) => {
                  const method = e.target.value;
                  if (method === "Visual" || method === "Reading" || method === "Practice-first")
                    setDraft({ ...draft, method });
                }}
              >
                {["Visual", "Practice-first", "Reading"].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
            <label className="text-xs text-muted-foreground">
              Weekly study goal (minutes)
              <input
                type="number"
                min={30}
                max={2400}
                step={15}
                required
                className={fieldClass}
                value={draft.weeklyGoal}
                onChange={(e) => setDraft({ ...draft, weeklyGoal: Number(e.target.value) })}
              />
            </label>
          </div>
        </section>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="submit" disabled={!draft.courseIds.length || !draft.name.trim()}>
            <Save />
            Save academic profile
          </Button>
          <Button type="button" variant="outline" onClick={() => setReset(true)}>
            <RotateCcw />
            Reset local progress
          </Button>
        </div>
        {!draft.courseIds.length && (
          <p className="mt-3 text-sm text-warning">Select at least one enrolled course.</p>
        )}
        <p className="mt-6 text-xs text-muted-foreground">
          Profiles and progress are saved on this device. Progress is device-local and does not sync
          across devices.
        </p>
      </form>
      <Dialog open={reset} onOpenChange={setReset}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset local progress?</DialogTitle>
            <DialogDescription>
              This removes all locally recorded assessments, practice and profile changes for all
              learner profiles.
            </DialogDescription>
          </DialogHeader>
          <Button
            variant="destructive"
            onClick={() => {
              academicActions.reset();
              setDraft(catalog.departments.length ? { ...profile } : profile);
              setReset(false);
              toast.success("Starting profiles restored");
            }}
          >
            Reset local workspace
          </Button>
          <Button variant="outline" onClick={() => setReset(false)}>
            Cancel
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
