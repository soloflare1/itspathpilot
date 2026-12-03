// Deterministic, explainable "learning intelligence" rules for the prototype.
// No AI: every output is derived from sample mastery data with the thresholds below.
import { topics, partners, groups } from "./sample";
import type {
  KnowledgeGap, LearningDNA, LearningRecommendation, MasteryRecord, StudentProfile, StudyGroup, StudyPartner,
  SubjectId, Thresholds, Topic, TopicStatus,
} from "./types";

export const defaultThresholds: Thresholds = { mastered: 90, developing: 70, progress: 40, ready: 70 };
export type Mastery = Record<string, number>;

export const topicById = (id: string): Topic => {
  const t = topics.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown topic ${id}`);
  return t;
};
export const subjectTopics = (s: SubjectId) => topics.filter((t) => t.subject === s);
export const m = (mastery: Mastery, id: string) => mastery[id] ?? 0;

export function bandOf(value: number, th: Thresholds): Exclude<TopicStatus, "locked"> {
  if (value >= th.mastered) return "mastered";
  if (value >= th.developing) return "developing";
  if (value >= th.progress) return "progress";
  return "improve";
}

export const weakPrereqs = (id: string, mastery: Mastery, th: Thresholds) =>
  topicById(id).prereqs.filter((p) => m(mastery, p) < th.ready);

/** Locked = the student hasn't started building this topic (below "progress") and a prerequisite isn't ready. */
export function statusOf(id: string, mastery: Mastery, th: Thresholds): TopicStatus {
  const v = m(mastery, id);
  if (v < th.progress && weakPrereqs(id, mastery, th).length > 0) return "locked";
  return bandOf(v, th);
}

export const dependentsOf = (id: string) => topics.filter((t) => t.prereqs.includes(id)).map((t) => t.id);
export function allDependents(id: string, acc = new Set<string>()): string[] {
  for (const d of dependentsOf(id)) if (!acc.has(d)) { acc.add(d); allDependents(d, acc); }
  return [...acc];
}

/** Deepest weak ancestors: weak prerequisites whose own prerequisites are all ready. */
export function rootCauses(id: string, mastery: Mastery, th: Thresholds, seen = new Set<string>()): string[] {
  const out = new Set<string>();
  for (const p of weakPrereqs(id, mastery, th)) {
    if (seen.has(p)) continue;
    seen.add(p);
    const deeper = rootCauses(p, mastery, th, seen);
    (deeper.length ? deeper : [p]).forEach((x) => out.add(x));
  }
  return [...out];
}

export function readiness(id: string, mastery: Mastery, th: Thresholds) {
  const pre = topicById(id).prereqs;
  if (!pre.length) return 100;
  return Math.round(Math.min(100, ...pre.map((p) => (m(mastery, p) / th.ready) * 100)));
}

export function findGaps(mastery: Mastery, th: Thresholds, subject?: SubjectId): KnowledgeGap[] {
  return topics
    .filter((t) => (!subject || t.subject === subject) && m(mastery, t.id) < th.ready && statusOf(t.id, mastery, th) !== "locked")
    .map((t) => {
      const roots = rootCauses(t.id, mastery, th);
      const root = roots[0] ?? null;
      const affects = allDependents(t.id);
      return {
        topicId: t.id, mastery: m(mastery, t.id), rootCause: root, affects,
        explanation: root
          ? `${t.title} is weak because its prerequisite ${topicById(root).title} is at ${m(mastery, root)}% (needs ${th.ready}%).`
          : `${t.title} is a root gap: its prerequisites are ready, so practising it directly will help${affects.length ? ` and unblock ${affects.length} later topic${affects.length > 1 ? "s" : ""}` : ""}.`,
      };
    })
    .sort((a, b) => Number(!!a.rootCause) - Number(!!b.rootCause) || b.affects.length - a.affects.length || a.mastery - b.mastery);
}

export function generateRoadmap(subject: SubjectId, mastery: Mastery, th: Thresholds): LearningRecommendation[] {
  const ready: LearningRecommendation[] = [];
  const blocked: LearningRecommendation[] = [];
  const done: LearningRecommendation[] = [];
  for (const t of subjectTopics(subject)) {
    const v = m(mastery, t.id);
    const unlocks = dependentsOf(t.id).map((d) => topicById(d).title);
    const weak = weakPrereqs(t.id, mastery, th);
    if (v >= th.mastered) { done.push({ topicId: t.id, kind: "done", priority: 0, reason: `Mastered at ${v}% (≥ ${th.mastered}%).`, blockedBy: [], unlocks }); continue; }
    if (weak.length) {
      blocked.push({ topicId: t.id, kind: "blocked", priority: 0, blockedBy: weak, unlocks,
        reason: `Held back until ${weak.map((w) => `${topicById(w).title} (${m(mastery, w)}%)`).join(" and ")} reach${weak.length > 1 ? "" : "es"} ${th.ready}%.` });
      continue;
    }
    const impact = allDependents(t.id).length;
    const priority = Math.max(0, th.mastered - v) + impact * 15;
    const kind = v === 0 ? "advance" : v < th.progress ? "revise" : v < th.developing ? "continue" : "review";
    const why = {
      advance: "All prerequisites are ready, so this is the next new concept.",
      revise: `Below ${th.progress}% — revise the fundamentals before moving on.`,
      continue: `In progress — reach ${th.ready}% to unlock dependent topics.`,
      review: `Nearly mastered — a short review takes it past ${th.mastered}%.`,
    }[kind];
    ready.push({ topicId: t.id, kind, priority, blockedBy: [], unlocks,
      reason: `${why}${impact && kind !== "review" ? ` Unblocks ${impact} later topic${impact > 1 ? "s" : ""}.` : ""}` });
  }
  ready.sort((a, b) => b.priority - a.priority);
  return [...ready, ...blocked, ...done].map((r, i) => ({ ...r, priority: r.kind === "done" ? 0 : i + 1 }));
}

const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

export function consistencyOf(student: StudentProfile) {
  const daily = student.weeklyGoalMinutes / 7;
  return Math.round((student.weeklyMinutes.filter((x) => x >= daily).length / 7) * 100);
}

export function buildDNA(student: StudentProfile, mastery: Mastery, th: Thresholds, accuracy: number): LearningDNA {
  const recs: MasteryRecord[] = topics.map((t) => ({ topicId: t.id, mastery: m(mastery, t.id) }));
  const sorted = [...recs].sort((a, b) => b.mastery - a.mastery);
  const by = (d: string) => avg(topics.filter((t) => t.difficulty === d).map((t) => m(mastery, t.id)));
  const bySubject = { math: avg(subjectTopics("math").map((t) => m(mastery, t.id))), prog: avg(subjectTopics("prog").map((t) => m(mastery, t.id))) };
  const consistency = consistencyOf(student);
  const distribution: Record<TopicStatus, number> = { mastered: 0, developing: 0, progress: 0, improve: 0, locked: 0 };
  topics.forEach((t) => distribution[statusOf(t.id, mastery, th)]++);
  const gaps = findGaps(mastery, th);
  const rootGap = gaps.find((g) => !g.rootCause);
  const strongSub = bySubject.math >= bySubject.prog ? "Mathematics" : "Programming";
  const weakSub = strongSub === "Mathematics" ? "Programming" : "Mathematics";
  return {
    overall: avg(recs.map((r) => r.mastery)), bySubject, consistency, distribution,
    strengths: sorted.filter((r) => r.mastery >= th.developing).slice(0, 4),
    weaknesses: [...sorted].reverse().filter((r) => r.mastery < th.ready).slice(0, 4),
    skills: [
      { skill: "Foundations", value: by("Beginner"), basis: "Average mastery of Beginner topics" },
      { skill: "Application", value: by("Intermediate"), basis: "Average mastery of Intermediate topics" },
      { skill: "Advanced reasoning", value: by("Advanced"), basis: "Average mastery of Advanced topics" },
      { skill: "Mathematics", value: bySubject.math, basis: "Average across 6 maths topics" },
      { skill: "Programming", value: bySubject.prog, basis: "Average across 7 programming topics" },
      { skill: "Consistency", value: consistency, basis: "Days this week that met the daily study goal" },
      { skill: "Accuracy", value: accuracy, basis: "Average score across recorded assessments" },
    ],
    insights: [
      { title: `${strongSub} is your stronger subject`, detail: `${Math.max(bySubject.math, bySubject.prog)}% vs ${Math.min(bySubject.math, bySubject.prog)}% in ${weakSub}.`, basis: "Subject averages of topic mastery" },
      rootGap
        ? { title: `Root gap: ${topicById(rootGap.topicId).title}`, detail: `At ${rootGap.mastery}%, it holds back ${rootGap.affects.length} dependent topic${rootGap.affects.length === 1 ? "" : "s"}.`, basis: `Prerequisite graph + ${th.ready}% readiness threshold` }
        : { title: "No root gaps detected", detail: "Every unlocked topic is at or above the readiness threshold.", basis: "Knowledge Gap Engine" },
      { title: consistency >= 60 ? "Consistent study rhythm" : "Study rhythm is irregular", detail: `${Math.round((consistency / 100) * 7)} of 7 days met your ${Math.round(student.weeklyGoalMinutes / 7)}-minute daily goal.`, basis: "Weekly activity log" },
    ],
  };
}

export interface PartnerMatch { partner: StudyPartner; score: number; theyHelp: string[]; youHelp: string[]; sharedGoals: string[]; samePref: boolean }
export function matchPartners(student: StudentProfile, mastery: Mastery, th: Thresholds): PartnerMatch[] {
  return partners.map((p) => {
    const theyHelp = p.strengths.filter((t) => m(mastery, t) < th.ready);
    const youHelp = p.weaknesses.filter((t) => m(mastery, t) >= 80);
    const sharedGoals = p.goals.filter((g) => student.goals.includes(g));
    const samePref = p.studyPreference === student.studyPreference;
    const score = Math.min(98, 20 + theyHelp.length * 16 + youHelp.length * 10 + sharedGoals.length * 12 + (samePref ? 8 : 0));
    return { partner: p, score, theyHelp, youHelp, sharedGoals, samePref };
  }).sort((a, b) => b.score - a.score);
}

export interface GroupMatch { group: StudyGroup; score: number; gapFocus: string[] }
export function matchGroups(mastery: Mastery, th: Thresholds, extra: StudyGroup[] = []): GroupMatch[] {
  return [...extra, ...groups].map((g) => {
    const gapFocus = g.focus.filter((t) => m(mastery, t) < th.ready);
    return { group: g, gapFocus, score: Math.min(97, 25 + gapFocus.length * 24) };
  }).sort((a, b) => b.score - a.score);
}

/** Blend new assessment evidence into existing mastery (60% weight on the new result). */
export const blendMastery = (old: number, pct: number) => Math.round(old * 0.4 + pct * 0.6);
