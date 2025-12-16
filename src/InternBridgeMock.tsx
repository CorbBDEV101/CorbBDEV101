import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Lightweight icon shims so the mock runs without external icon deps.
// Replace with lucide-react imports in a real app.
const Icon = ({ label }: { label: string }) => (
  <span
    aria-hidden
    className="inline-flex h-4 w-4 items-center justify-center rounded border text-[10px] font-semibold"
  >
    {label}
  </span>
);

const brand = {
  name: "InternBridge",
  tagline: "Schools ↔ Employers. Placements that just work.",
};

const statusStyles: Record<string, string> = {
  Compliant: "bg-emerald-100 text-emerald-900 border-emerald-200",
  Pending: "bg-amber-100 text-amber-900 border-amber-200",
  Action: "bg-rose-100 text-rose-900 border-rose-200",
};

type Role = "school" | "employer";
type Page = "login" | "landing" | "school" | "employer" | "matching" | "pricing";

type Student = {
  id: string;
  name: string;
  grade: string;
  pathway: string;
  availability: string;
  status: "Compliant" | "Pending" | "Action";
  hours: number;
  employer?: string;
};

type EmployerRole = {
  id: string;
  title: string;
  location: string;
  schedule: string;
  seats: number;
  filled: number;
  requirements: string[];
};

const sampleStudents: Student[] = [
  {
    id: "STU-1024",
    name: "Ava Thompson",
    grade: "Senior",
    pathway: "Business / Marketing",
    availability: "Mon–Thu 2–5pm",
    status: "Compliant",
    hours: 42,
    employer: "Wind River Realty",
  },
  {
    id: "STU-1091",
    name: "Noah Martinez",
    grade: "Junior",
    pathway: "IT / Support",
    availability: "Tue–Fri 3–6pm",
    status: "Pending",
    hours: 18,
    employer: "Riverton Tech Co-op",
  },
  {
    id: "STU-1107",
    name: "Mia Patel",
    grade: "Senior",
    pathway: "Health Sciences",
    availability: "Mon/Wed 1–4pm",
    status: "Action",
    hours: 9,
    employer: "Homestead Assisted Living",
  },
  {
    id: "STU-1120",
    name: "Ethan Lee",
    grade: "Sophomore",
    pathway: "Construction Trades",
    availability: "Fri 1–5pm",
    status: "Compliant",
    hours: 25,
    employer: "High Plains Builders",
  },
];

const sampleEmployerRoles: EmployerRole[] = [
  {
    id: "JOB-204",
    title: "Marketing Intern",
    location: "Riverton, WY",
    schedule: "3–6 hrs/week",
    seats: 3,
    filled: 2,
    requirements: ["Reliable transportation", "Basic Canva", "Professional communication"],
  },
  {
    id: "JOB-219",
    title: "IT Support Intern",
    location: "Shoshoni / Remote",
    schedule: "4–8 hrs/week",
    seats: 2,
    filled: 1,
    requirements: ["Basic troubleshooting", "Customer service", "Device setup"],
  },
  {
    id: "JOB-233",
    title: "Construction Assistant Intern",
    location: "Riverton, WY",
    schedule: "Fridays",
    seats: 2,
    filled: 0,
    requirements: ["Safety orientation", "Work boots", "Punctuality"],
  },
];

function Pill({ label }: { label: keyof typeof statusStyles }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[label]}`}
    >
      <Icon label="✓" />
      {label}
    </span>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border bg-white shadow-sm ${className}`}>{children}</div>;
}

function CardHeader({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`border-b p-4 ${className}`}>{children}</div>;
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <div className="text-lg font-semibold">{children}</div>;
}

function Button({
  children,
  onClick,
  variant = "solid",
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "icon";
  className?: string;
}) {
  const base = "inline-flex items-center justify-center font-medium transition";
  const variants: Record<string, string> = {
    solid: "bg-black text-white hover:bg-black/90",
    outline: "border border-black text-black hover:bg-black hover:text-white",
    ghost: "text-black/70 hover:text-black",
  };
  const sizes: Record<string, string> = {
    sm: "px-3 py-1.5 text-xs rounded-2xl",
    md: "px-3.5 py-2.5 text-sm rounded-2xl",
    icon: "h-9 w-9 rounded-2xl",
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
}

function Input({ value, onChange, placeholder, className = "" }: any) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full rounded-2xl border px-3 py-2 text-sm focus:border-black focus:outline-none ${className}`}
    />
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-black/5 px-2.5 py-1 text-xs">{children}</span>;
}

function Stat({ title, value, icon }: { title: string; value: string; icon: string }) {
  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">{title}</div>
            <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
          </div>
          <div className="rounded-2xl border bg-gray-50 p-2">
            <Icon label={icon} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Topbar({ title, onLogout }: { title: string; onLogout?: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <div className="text-sm text-gray-500">{brand.name}</div>
        <div className="text-xl font-semibold tracking-tight">{title}</div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="border-gray-200 text-gray-600">
          <Icon label="!" />
        </Button>
        {onLogout ? (
          <Button variant="outline" className="border-gray-200" onClick={onLogout}>
            <span className="mr-2 inline-block">⎋</span> Log out
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function Sidebar({ page, setPage, role }: { page: Page; setPage: (p: Page) => void; role: Role }) {
  const items = useMemo(() => {
    const common = [
      { key: "matching" as Page, label: "Matching Engine", icon: "✦" },
      { key: "pricing" as Page, label: "Plans", icon: "✓" },
    ];
    return role === "school"
      ? [{ key: "school" as Page, label: "School Dashboard", icon: "🎓" }, ...common]
      : [{ key: "employer" as Page, label: "Employer Dashboard", icon: "🏢" }, ...common];
  }, [role]);

  return (
    <div className="flex h-full flex-col gap-2 rounded-3xl border bg-white p-3 shadow-sm">
      <div className="flex items-center gap-2 px-2 py-2">
        <div className="grid h-9 w-9 place-items-center rounded-2xl border bg-white">
          <Icon label="★" />
        </div>
        <div>
          <div className="text-sm font-semibold leading-tight">{brand.name}</div>
          <div className="text-xs text-gray-500">B2B Internship Platform</div>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-1">
        {items.map(({ key, label, icon }) => {
          const active = page === key;
          return (
            <button
              key={key}
              onClick={() => setPage(key)}
              className={`flex items-center justify-between rounded-2xl px-3 py-2 text-sm transition ${
                active ? "bg-black text-white" : "text-gray-800 hover:bg-gray-100"
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon label={icon} />
                {label}
              </span>
              <span className={`text-xs ${active ? "opacity-100" : "opacity-40"}`}>&rsaquo;</span>
            </button>
          );
        })}
      </div>

      <div className="mt-auto rounded-2xl border bg-gray-50 p-3">
        <div className="text-xs text-gray-500">Quick pitch</div>
        <div className="mt-1 text-sm font-medium leading-snug">
          “One system to place, track, and prove internships.”
        </div>
      </div>
    </div>
  );
}

function Landing({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <div className="mx-auto max-w-6xl px-5 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-2xl border bg-white shadow-sm">
              <Icon label="★" />
            </div>
            <div>
              <div className="text-sm font-semibold">{brand.name}</div>
              <div className="text-xs text-gray-500">Schools ↔ Employers</div>
            </div>
          </div>
          <Button onClick={onGetStarted}>Sign in</Button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs">
              <Badge>New</Badge>
              Offline-friendly demo for FBLA
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Internships, without the spreadsheets.
            </h1>
            <p className="mt-3 text-base text-gray-600 md:text-lg">
              {brand.tagline} InternBridge standardizes approvals, tracking, and feedback — so schools save time and
              employers get vetted talent.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button onClick={onGetStarted}>Open the platform</Button>
              <Button
                variant="outline"
                className="border-gray-200 text-black"
                onClick={() => {
                  const el = document.getElementById("features");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                See features
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Stat title="Placements" value="Fast" icon="👥" />
              <Stat title="Compliance" value="Trackable" icon="✔" />
              <Stat title="Reporting" value="Instant" icon="📊" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Live Snapshot</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Card>
                    <CardContent>
                      <div className="text-xs text-gray-500">Schools onboarded</div>
                      <div className="mt-1 text-2xl font-semibold">12</div>
                      <div className="mt-2 text-xs text-gray-500">Avg. admin time saved</div>
                      <div className="mt-1 text-sm font-medium">~6 hrs / week</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent>
                      <div className="text-xs text-gray-500">Employers partnered</div>
                      <div className="mt-1 text-2xl font-semibold">28</div>
                      <div className="mt-2 text-xs text-gray-500">Placement success</div>
                      <div className="mt-1 text-sm font-medium">92%</div>
                    </CardContent>
                  </Card>
                </div>
                <div className="rounded-2xl border bg-gray-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">Most common blocker</div>
                      <div className="text-xs text-gray-500">Missing forms & approvals</div>
                    </div>
                    <Pill label="Pending" />
                  </div>
                  <div className="mt-3 text-sm">
                    InternBridge auto-checks requirements and alerts the right person — before anyone falls behind.
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div id="features" className="mt-12 grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">School Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              See placements, hours, and compliance at a glance — with action alerts.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Employer Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              Post roles, review matches, and submit feedback without paperwork.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Matching Engine</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600">
              Matches students by pathway, availability, and requirements — then tracks outcomes.
            </CardContent>
          </Card>
        </div>

        <div className="mt-10 text-center text-xs text-gray-500">
          This is a mockup for presentation use (offline demo).
        </div>
      </div>
    </div>
  );
}

function Login({ onLogin, onBack }: { onLogin: (role: Role) => void; onBack: () => void }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("school");

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
      <div className="mx-auto max-w-md px-5 py-10">
        <Button variant="ghost" className="mb-6" onClick={onBack}>
          ← Back
        </Button>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Sign in to {brand.name}</CardTitle>
              <div className="text-sm text-gray-500">Choose a role to view the platform.</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-sm font-medium">Email</div>
                <Input
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="name@school.edu or hr@company.com"
                />
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium">Role</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setRole("school")}
                    className={`rounded-2xl border px-3 py-2 text-sm transition ${
                      role === "school" ? "bg-black text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">🎓 School Admin</span>
                  </button>
                  <button
                    onClick={() => setRole("employer")}
                    className={`rounded-2xl border px-3 py-2 text-sm transition ${
                      role === "employer" ? "bg-black text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">🏢 Employer</span>
                  </button>
                </div>
              </div>
              <Button className="w-full" onClick={() => onLogin(role)}>
                Enter platform
              </Button>
              <div className="text-xs text-gray-500">Demo mode: no password required.</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

function SchoolDashboard() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sampleStudents;
    return sampleStudents.filter((s) =>
      [s.name, s.pathway, s.status, s.employer ?? ""].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  const counts = useMemo(() => {
    const c = { Compliant: 0, Pending: 0, Action: 0 } as Record<string, number>;
    sampleStudents.forEach((s) => (c[s.status] += 1));
    return c;
  }, []);

  return (
    <div className="space-y-4">
      <Topbar title="School Dashboard" />
      <div className="grid gap-3 md:grid-cols-3">
        <Stat title="Students Active" value={`${sampleStudents.length}`} icon="👥" />
        <Stat title="Compliant" value={`${counts.Compliant}`} icon="✔" />
        <Stat title="Action Needed" value={`${counts.Action}`} icon="!" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Placements & Compliance</CardTitle>
          <div className="mt-2 flex items-center gap-2">
            <div className="relative w-full">
              <Input
                value={query}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                placeholder="Search student, pathway, status, employer…"
                className="pl-3"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-2xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3 hidden md:table-cell">Pathway</th>
                  <th className="px-4 py-3 hidden md:table-cell">Employer</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Hours</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-t">
                    <td className="px-4 py-3">
                      <div className="font-medium">{s.name}</div>
                      <div className="text-xs text-gray-500">
                        {s.grade} • {s.id}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">{s.pathway}</td>
                    <td className="px-4 py-3 hidden md:table-cell">{s.employer}</td>
                    <td className="px-4 py-3">
                      <Pill label={s.status} />
                    </td>
                    <td className="px-4 py-3 font-medium">{s.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <Card>
              <CardContent>
                <div className="text-sm font-medium">Action Center</div>
                <div className="mt-2 space-y-2 text-sm">
                  <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-3">
                    <div>
                      <div className="font-medium">Missing Parent Permission</div>
                      <div className="text-xs text-gray-500">Mia Patel • Due today</div>
                    </div>
                    <Pill label="Action" />
                  </div>
                  <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-3">
                    <div>
                      <div className="font-medium">Employer Feedback Pending</div>
                      <div className="text-xs text-gray-500">Noah Martinez • 3 days</div>
                    </div>
                    <Pill label="Pending" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="text-sm font-medium">One-click Reports</div>
                <div className="mt-2 text-sm text-gray-600">
                  Generate district-ready internship reports (hours, outcomes, employer feedback) in seconds.
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" className="border-gray-200 text-black">
                    Hours Report
                  </Button>
                  <Button variant="outline" className="border-gray-200 text-black">
                    Compliance Report
                  </Button>
                  <Button>Outcome Summary</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function EmployerDashboard() {
  const [query, setQuery] = useState("");
  const roles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sampleEmployerRoles;
    return sampleEmployerRoles.filter((r) =>
      [r.title, r.location, r.schedule, r.requirements.join(" ")].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  const matched = useMemo(() => sampleStudents.filter((s) => s.employer && s.status !== "Action"), []);

  return (
    <div className="space-y-4">
      <Topbar title="Employer Dashboard" />
      <div className="grid gap-3 md:grid-cols-3">
        <Stat title="Open Roles" value={`${sampleEmployerRoles.length}`} icon="🏢" />
        <Stat title="Matched Students" value={`${matched.length}`} icon="👥" />
        <Stat title="Avg. Time Saved" value="~2 hrs / week" icon="⏱" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Roles & Matches</CardTitle>
          <div className="mt-2 flex items-center gap-2">
            <div className="relative w-full">
              <Input
                value={query}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                placeholder="Search roles, requirements…"
              />
            </div>
            <Button>Post a role</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {roles.map((r) => (
              <Card key={r.id}>
                <CardContent>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold">{r.title}</div>
                      <div className="text-xs text-gray-500">
                        {r.location} • {r.schedule}
                      </div>
                    </div>
                    <Badge>
                      {r.filled}/{r.seats} filled
                    </Badge>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {r.requirements.map((req) => (
                      <span key={req} className="rounded-full border px-2.5 py-1 text-xs">
                        {req}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button variant="outline" className="border-gray-200 text-black">
                      View matches
                    </Button>
                    <Button>Request candidates</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border bg-gray-50 p-4">
            <div className="text-sm font-medium">Feedback (2 clicks)</div>
            <div className="mt-1 text-sm text-gray-600">
              Submit performance feedback that schools can instantly see — keeping everyone accountable.
            </div>
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              {matched.slice(0, 2).map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl border bg-white p-3">
                  <div>
                    <div className="text-sm font-medium">{s.name}</div>
                    <div className="text-xs text-gray-500">
                      {s.pathway} • {s.availability}
                    </div>
                  </div>
                  <Button variant="outline" className="border-gray-200 text-black">
                    Send feedback
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MatchingEngine() {
  const [filters, setFilters] = useState({
    pathway: "All",
    availability: "All",
    compliance: "All",
  });

  const pathways = ["All", ...Array.from(new Set(sampleStudents.map((s) => s.pathway)))];
  const compliance = ["All", "Compliant", "Pending", "Action"];

  const matches = useMemo(() => {
    return sampleStudents
      .filter((s) => (filters.pathway === "All" ? true : s.pathway === filters.pathway))
      .filter((s) => (filters.compliance === "All" ? true : s.status === filters.compliance))
      .map((s) => {
        let score = 70;
        if (s.status === "Compliant") score += 20;
        if (s.status === "Pending") score += 10;
        if (s.grade === "Senior") score += 5;
        score += Math.min(10, Math.floor(s.hours / 5));
        return { ...s, score: Math.min(99, score) };
      })
      .sort((a, b) => b.score - a.score);
  }, [filters]);

  return (
    <div className="space-y-4">
      <Topbar title="Matching Engine" />
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Match students to roles — fast</CardTitle>
          <div className="text-sm text-gray-500">Filters demonstrate how InternBridge matches by pathway and compliance.</div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 md:grid-cols-3">
            <div className="rounded-2xl border bg-gray-50 p-3">
              <div className="text-xs text-gray-500">Pathway</div>
              <select
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm"
                value={filters.pathway}
                onChange={(e) => setFilters((f) => ({ ...f, pathway: e.target.value }))}
              >
                {pathways.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-3">
              <div className="text-xs text-gray-500">Compliance</div>
              <select
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm"
                value={filters.compliance}
                onChange={(e) => setFilters((f) => ({ ...f, compliance: e.target.value }))}
              >
                {compliance.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-3">
              <div className="text-xs text-gray-500">Availability</div>
              <select
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm"
                value={filters.availability}
                onChange={(e) => setFilters((f) => ({ ...f, availability: e.target.value }))}
              >
                {["All", "Mon–Thu 2–5pm", "Tue–Fri 3–6pm", "Mon/Wed 1–4pm", "Fri 1–5pm"].map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3 hidden md:table-cell">Pathway</th>
                  <th className="px-4 py-3">Compliance</th>
                  <th className="px-4 py-3">Match Score</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {matches.map((m) => (
                  <tr key={m.id} className="border-t">
                    <td className="px-4 py-3">
                      <div className="font-medium">{m.name}</div>
                      <div className="text-xs text-gray-500">
                        {m.grade} • {m.availability}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">{m.pathway}</td>
                    <td className="px-4 py-3">
                      <Pill label={m.status} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-28 overflow-hidden rounded-full bg-gray-100">
                          <div className="h-full bg-black" style={{ width: `${m.score}%` }} />
                        </div>
                        <div className="text-xs font-medium">{m.score}%</div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="sm">Place</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-2xl border bg-gray-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-medium">Why this is powerful (sales line)</div>
                <div className="mt-1 text-sm text-gray-600">
                  “InternBridge matches students based on pathway, availability, and compliance — then tracks outcomes
                  automatically.”
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs">
                <Icon label="✦" /> Matching
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Pricing() {
  return (
    <div className="space-y-4">
      <Topbar title="Plans" />
      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">School Core</CardTitle>
            <div className="text-sm text-gray-500">For a single school</div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-tight">$99/mo</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>• Placements + approvals</li>
              <li>• Compliance tracking</li>
              <li>• Hours + feedback</li>
            </ul>
            <Button className="mt-4 w-full">Select</Button>
          </CardContent>
        </Card>

        <Card className="border-black">
          <CardHeader>
            <CardTitle className="text-base">District Plus</CardTitle>
            <div className="text-sm text-gray-500">Most popular</div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-tight">$299/mo</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>• Multi-school dashboards</li>
              <li>• Pathway reporting</li>
              <li>• Priority matching</li>
            </ul>
            <Button className="mt-4 w-full">Select</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Employer Partner</CardTitle>
            <div className="text-sm text-gray-500">For businesses</div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-tight">$49/mo</div>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>• Post roles + review matches</li>
              <li>• Feedback in 2 clicks</li>
              <li>• Candidate shortlists</li>
            </ul>
            <Button className="mt-4 w-full">Select</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-medium">Suggestion selling line</div>
              <div className="text-sm text-gray-600">
                Add Employer Analytics + Outcome Reporting to prove impact for funding and accountability.
              </div>
            </div>
            <Button variant="outline" className="border-gray-200 text-black">
              Add-ons
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function InternBridgeMock() {
  const [page, setPage] = useState<Page>("landing");
  const [role, setRole] = useState<Role>("school");

  const goPlatform = (r: Role) => {
    setRole(r);
    setPage(r === "school" ? "school" : "employer");
  };

  if (page === "landing") {
    return <Landing onGetStarted={() => setPage("login")} />;
  }

  if (page === "login") {
    return <Login onLogin={goPlatform} onBack={() => setPage("landing")} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-4 md:px-6 md:py-6">
        <div className="grid gap-4 md:grid-cols-[260px_1fr]">
          <Sidebar page={page} setPage={setPage} role={role} />
          <div className="rounded-3xl border bg-white p-4 shadow-sm md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    Demo view • Role: <span className="font-medium">{role}</span>
                  </div>
                  <Button variant="outline" className="border-gray-200 text-black" onClick={() => setPage("login")}>
                    Switch role
                  </Button>
                </div>

                <div className="mt-4">
                  {page === "school" ? <SchoolDashboard /> : null}
                  {page === "employer" ? <EmployerDashboard /> : null}
                  {page === "matching" ? <MatchingEngine /> : null}
                  {page === "pricing" ? <Pricing /> : null}
                </div>

                <div className="mt-6 rounded-2xl border bg-gray-50 p-4 text-sm">
                  <div className="flex items-center gap-2 font-medium">
                    <Icon label="★" /> Presentation tip
                  </div>
                  <div className="mt-1 text-gray-600">
                    If judges interrupt, jump to <span className="font-medium">Matching Engine</span> and say: “This is
                    where InternBridge prevents students from falling through the cracks.”
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
