import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  Route as RouteIcon,
  Network,
  ClipboardCheck,
  BarChart3,
  Settings,
  Search,
  Menu,
  X,
  Dna,
  Code2,
  BookOpen,
  Users,
  GraduationCap,
} from "lucide-react";
import { Logo } from "@/components/pp/Logo";
import { Button } from "@/components/ui/button";
import { useAcademicLearner } from "@/lib/academic/store";
import { academicActions } from "@/lib/academic/store";
import { catalog } from "@/lib/academic/catalog";
import { pageMeta } from "@/lib/academic/meta";
export const Route = createFileRoute("/app")({
  head: () => pageMeta("Student workspace", "Your university-wide adaptive learning workspace."),
  component: AppLayout,
});
const items = [
  { to: "/app", label: "Overview", icon: LayoutDashboard },
  { to: "/app/dna", label: "Learning DNA", icon: Dna },
  { to: "/app/map", label: "Knowledge Map", icon: Network },
  { to: "/app/roadmap", label: "My Roadmap", icon: RouteIcon },
  { to: "/app/assessments", label: "Assessments", icon: ClipboardCheck },
  { to: "/app/assistant", label: "Course Assistant", icon: BookOpen },
  { to: "/app/groups", label: "Study Groups", icon: Users },
  { to: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/app/settings", label: "Settings", icon: Settings },
] as const;
function AppLayout() {
  const l = useAcademicLearner();
  const [mobile, setMobile] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const results = q.trim()
    ? l.topics.filter((t) => t.title.toLowerCase().includes(q.trim().toLowerCase()))
    : [];
  const department = catalog.departments.find((d) => d.id === l.profile.departmentId);
  const Side = (
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center px-6">
        <Logo />
      </div>
      <div className="mx-5 mb-6 border-y border-sidebar-border py-4">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
          Academic workspace
        </p>
        <p className="mt-2 text-sm font-semibold">{department?.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Semester {l.profile.semester} · {l.courses.length} courses
        </p>
      </div>
      <nav aria-label="Main navigation" className="flex-1 space-y-1 overflow-y-auto px-3">
        {items.map((i) => (
          <div key={i.to}>
            <Link
              to={i.to}
              onClick={() => setMobile(false)}
              activeOptions={{ exact: i.to === "/app" }}
              className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-sidebar-foreground/65 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-foreground font-semibold" }}
            >
              <i.icon className="size-4" />
              {i.label}
            </Link>
            {i.to === "/app/assistant" && l.tools.includes("coding") && (
              <Link
                to="/app/coding"
                onClick={() => setMobile(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-sidebar-foreground/65 hover:bg-sidebar-accent"
                activeProps={{
                  className: "bg-sidebar-accent text-sidebar-foreground font-semibold",
                }}
              >
                <Code2 className="size-4" />
                Coding Mentor
              </Link>
            )}
          </div>
        ))}
      </nav>
      <div className="m-5 border-t border-border pt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-warning" />
          Personal learning workspace
        </span>
        <p className="mt-2 leading-relaxed">
          Your progress, your pace
          <br />
          Saved on this device
        </p>
        <Link to="/" className="mt-3 block text-primary">
          About PathPilot ↗
        </Link>
      </div>
    </div>
  );
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-sidebar-border bg-sidebar lg:block">
        {Side}
      </aside>
      {mobile && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-background/80" onClick={() => setMobile(false)} />
          <aside className="relative h-full w-72 border-r border-border bg-sidebar">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-3 top-5"
              onClick={() => setMobile(false)}
              aria-label="Close menu"
            >
              <X />
            </Button>
            {Side}
          </aside>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-20 items-center gap-3 border-b border-border bg-background px-4 sm:px-8">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 lg:hidden"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
          >
            <Menu />
          </Button>
          <div className="relative max-w-xs flex-1">
            <Search className="absolute left-0 top-3 size-4 text-muted-foreground" />
            <input
              aria-label="Search topics"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search your concepts"
              className="h-10 w-full bg-transparent pl-6 text-sm outline-none"
            />
            {q && (
              <div className="absolute mt-2 w-full rounded-md border border-border bg-popover p-1 shadow-lg">
                {results.length ? (
                  results.map((t) => (
                    <Button
                      key={t.id}
                      variant="ghost"
                      className="h-auto w-full justify-start whitespace-normal text-left"
                      onClick={() => {
                        setQ("");
                        navigate({ to: "/app/map", search: { topic: t.id } });
                      }}
                    >
                      {t.title}
                    </Button>
                  ))
                ) : (
                  <p className="p-3 text-xs text-muted-foreground">
                    No matching concepts in your courses.
                  </p>
                )}
              </div>
            )}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <GraduationCap className="hidden size-4 text-muted-foreground sm:block" />
            <label className="min-w-0">
              <span className="sr-only">Learner profile</span>
              <select
                aria-label="Learner profile"
                value={l.profile.id}
                onChange={(e) => {
                  academicActions.selectStudent(e.target.value);
                  setQ("");
                }}
                className="max-w-40 rounded-md border border-border bg-surface p-2 text-xs sm:max-w-52"
              >
                {l.studentOptions.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.departmentId.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>
            <Link
              to="/app/settings"
              aria-label="Academic profile"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-bold text-primary"
            >
              {l.profile.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </Link>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
