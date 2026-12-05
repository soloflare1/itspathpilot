import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check, ArrowUpRight, BookOpen } from "lucide-react";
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
import { statusOf, topicById } from "@/lib/academic/engine";
import type { TopicStatus } from "@/lib/academic/types";
import { cn } from "@/lib/utils";
export const statusMeta: Record<
  TopicStatus,
  { label: string; color: string; bg: string; ring: string }
> = {
  mastered: { label: "Mastered", color: "text-success", bg: "bg-success", ring: "border-success" },
  developing: { label: "Developing", color: "text-cyan", bg: "bg-cyan", ring: "border-cyan" },
  progress: {
    label: "In progress",
    color: "text-primary",
    bg: "bg-primary",
    ring: "border-primary",
  },
  improve: {
    label: "Needs improvement",
    color: "text-warning",
    bg: "bg-warning",
    ring: "border-warning",
  },
  locked: {
    label: "Prerequisites needed",
    color: "text-muted-foreground",
    bg: "bg-muted-foreground",
    ring: "border-border",
  },
};
export function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Your learning intelligence
        </div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
export function SectionTitle({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold">{title}</h2>
      {aside}
    </div>
  );
}
export function ProgressBar({ value, tone = "bg-primary" }: { value: number; tone?: string }) {
  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
    >
      <div
        className={cn("h-full rounded-full transition-all", tone)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
export function Status({ id }: { id: string }) {
  const l = useAcademicLearner();
  const m = statusMeta[statusOf(catalog, id, l.profile.mastery)];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs", m.color)}>
      <span className={cn("size-1.5 shrink-0 rounded-full", m.bg)} />
      {m.label}
    </span>
  );
}
export function TopicRows({ ids }: { ids: string[] }) {
  const l = useAcademicLearner();
  return (
    <div className="divide-y divide-border">
      {ids.map((id) => (
        <Link
          key={id}
          to="/app/map"
          search={{ topic: id }}
          className="flex items-center gap-4 py-4"
        >
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex justify-between gap-3 text-sm">
              <span>{topicById(catalog, id).title}</span>
              <span className="text-muted-foreground">{l.profile.mastery[id] ?? 0}%</span>
            </div>
            <ProgressBar
              value={l.profile.mastery[id] ?? 0}
              tone={statusMeta[statusOf(catalog, id, l.profile.mastery)].bg}
            />
          </div>
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
        </Link>
      ))}
    </div>
  );
}
export const fieldClass =
  "mt-2 min-h-10 w-full rounded-md border border-input bg-surface px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring";
export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="border-y border-dashed border-border py-12 text-sm text-muted-foreground">
      {children}
    </div>
  );
}
export function LessonButton({
  topicId,
  label = "Guided practice",
  disabled = false,
}: {
  topicId: string;
  label?: string;
  disabled?: boolean;
}) {
  const l = useAcademicLearner();
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const t = topicById(catalog, topicId);
  const r = t.resources.find((r) => r.method === l.profile.method) ?? t.resources[0];
  return (
    <>
      <Button
        disabled={disabled}
        onClick={() => {
          setOpen(true);
          setChecked(false);
        }}
        size="sm"
      >
        <BookOpen />
        {label}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t.title}</DialogTitle>
            <DialogDescription>{l.profile.method} · guided lesson</DialogDescription>
          </DialogHeader>
          <h3 className="font-semibold">{r?.title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">{r?.text}</p>
          {t.subtopics.map((s) => (
            <section key={s.id} className="border-t border-border pt-4">
              <h4 className="text-sm font-semibold">{s.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.explanation}</p>
            </section>
          ))}
          <label className="mt-3 flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="mt-1 accent-primary"
            />
            I worked through the example and can explain the concept.
          </label>
          <p className="text-xs text-muted-foreground">
            Self-reported practice adds 6 mastery points. An assessment provides stronger evidence.
          </p>
          <Button
            disabled={!checked}
            onClick={() => {
              academicActions.practice(topicId);
              toast.success("Practice recorded · mastery updated");
              setOpen(false);
            }}
          >
            <Check />
            Complete practice
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
