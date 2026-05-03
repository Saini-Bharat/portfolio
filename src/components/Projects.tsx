"use client";

import { useEffect, useState, type ReactNode } from "react";
import Reveal from "./Reveal";

interface Stat {
  k: string;
  v: string;
  cls?: "ok" | "warn";
}

interface Chip {
  text: string;
  hot?: boolean;
}

interface Project {
  num: string;
  title: string;
  italic: string;
  tagAccent: string;
  tagBefore: string;
  tagAfter: string;
  status: string;
  desc: ReactNode;
  chips: Chip[];
  stats: Stat[];
}

const PROJECTS: Project[] = [
  {
    num: "PROJ.01",
    title: "ItsBot —",
    italic: "AI Marketing Automation",
    tagBefore: "event-driven · ",
    tagAccent: "5K–10K",
    tagAfter: " interactions/day · 10+ deployments",
    status: "running",
    desc: (
      <>
        <p>
          Designed a custom <strong>event-driven architecture</strong> using{" "}
          <code>RabbitMQ</code> — <strong>5 pools × 1000 channels</strong> —
          with a rule engine enabling scalable, trigger-based workflows across
          the platform.
        </p>
        <p>
          Built Node.js microservices handling{" "}
          <strong>5K–10K interactions/day</strong> across chatbot, email, and
          voice systems. Implemented real-time chat, agent handoff, and live bot
          communication over <code>WebSockets</code>.
        </p>
        <p>
          Developed <strong>AI-powered RAG pipelines</strong> using OpenAI,
          Claude, and Pinecone for contextual responses; integrated voice bots
          via Twilio + ElevenLabs. Improved API performance by{" "}
          <strong>~30%</strong> through caching, indexing, and distributed
          architecture.
        </p>
      </>
    ),
    chips: [
      { text: "Node.js" },
      { text: "MongoDB" },
      { text: "RabbitMQ", hot: true },
      { text: "WebSockets" },
      { text: "ReactFlow" },
      { text: "AWS" },
      { text: "OpenAI", hot: true },
      { text: "Pinecone", hot: true },
      { text: "Twilio" },
      { text: "ElevenLabs" },
    ],
    stats: [
      { k: "channels", v: "5,000", cls: "ok" },
      { k: "pool_layout", v: "5 × 1,000" },
      { k: "interactions/day", v: "5K – 10K", cls: "ok" },
      { k: "api_perf_gain", v: "+30%", cls: "ok" },
      { k: "surfaces", v: "chat · email · voice" },
      { k: "rag_providers", v: "OpenAI · Claude" },
      { k: "vector_store", v: "Pinecone" },
      { k: "deployments", v: "10+ clients", cls: "ok" },
    ],
  },
  {
    num: "PROJ.02",
    title: "TruGamer",
    italic: "— Unified Gaming Platform",
    tagBefore: "350K+ games · ",
    tagAccent: "14-day non-stop",
    tagAfter: " ingestion · 700+ users",
    status: "stable",
    desc: (
      <>
        <p>
          Engineered an <strong>IGDB game data ingestion pipeline</strong>{" "}
          processing <strong>350,000+ games</strong> with batching, rate
          limiting, and retry logic — sustained a{" "}
          <strong>14-day non-stop run with zero data loss</strong>; built a
          webhook pipeline for continuous updates.
        </p>
        <p>
          Integrated <strong>Steam, Xbox, and PSN APIs</strong> with custom
          per-platform ID resolution, reducing sync to{" "}
          <code>4–6 calls/platform/user</code>; implemented priority-queue
          scheduling and response caching for 700+ active users.
        </p>
        <p>
          Designed the full backend (<code>Strapi + PostgreSQL</code>) powering
          social profiles, follow graphs, XP gamification, queue management, and
          a release calendar.
        </p>
      </>
    ),
    chips: [
      { text: "Next.js", hot: true },
      { text: "Strapi" },
      { text: "PostgreSQL", hot: true },
      { text: "IGDB" },
      { text: "Steam" },
      { text: "Xbox" },
      { text: "PSN" },
      { text: "Node.js" },
      { text: "AWS" },
    ],
    stats: [
      { k: "catalog", v: "350,000+ games" },
      { k: "run_duration", v: "14 days · 0 loss", cls: "ok" },
      { k: "active_users", v: "700+" },
      { k: "sync_efficiency", v: "4–6 calls / user", cls: "ok" },
      { k: "platforms", v: "Steam · Xbox · PSN" },
      { k: "backend", v: "Strapi + PG" },
      { k: "strategy", v: "priority queue + cache" },
    ],
  },
  {
    num: "PROJ.03",
    title: "ICM —",
    italic: "Intelligent Cost Manager",
    tagBefore: "univ. of melbourne · ",
    tagAccent: "26-table schema",
    tagAfter: " · 8-level RBAC",
    status: "stable",
    desc: (
      <>
        <p>
          Built a <strong>production-grade cost benchmarking platform</strong>{" "}
          for the University of Melbourne, managing construction project costs
          across an <strong>8-level data hierarchy</strong> with real-time
          validation at every level.
        </p>
        <p>
          Designed a{" "}
          <strong>26-table normalized PostgreSQL schema</strong> with recursive
          parent-child cost verification and role-based access control
          (Owner/Admin/Editor/Viewer) using <code>Auth0</code>, <code>JWT</code>,
          and org-level data isolation.
        </p>
        <p>
          Engineered a multi-project benchmarking engine with{" "}
          <strong>variance analysis</strong>, year-based cost escalation, and
          interactive Highcharts visualizations.
        </p>
      </>
    ),
    chips: [
      { text: "Node.js" },
      { text: "PostgreSQL", hot: true },
      { text: "Supabase" },
      { text: "React" },
      { text: "AWS" },
      { text: "Auth0" },
      { text: "JWT" },
      { text: "Highcharts" },
    ],
    stats: [
      { k: "schema", v: "26 tables · normalized" },
      { k: "hierarchy", v: "8 levels · recursive" },
      { k: "roles", v: "Owner · Admin · Editor · Viewer" },
      { k: "auth", v: "Auth0 + JWT" },
      { k: "isolation", v: "org-level", cls: "ok" },
      { k: "analytics", v: "variance + escalation" },
      { k: "client", v: "Univ. of Melbourne" },
    ],
  },
];

export default function Projects() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setOpenIdx(0), 700);
    return () => clearTimeout(t);
  }, []);

  const onToggle = (idx: number) => (e: React.MouseEvent) => {
    if (openIdx === idx && (e.target as HTMLElement).closest(".proj-body")) {
      const sel = window.getSelection();
      if (sel && sel.toString()) return;
    }
    setOpenIdx((cur) => (cur === idx ? null : idx));
  };

  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-num">// 04</div>
          <div className="sec-title">
            case <span className="it">files</span>
          </div>
          <div className="sec-cmd">
            <span className="accent">$</span> ls -la projects/ — click to expand
          </div>
        </Reveal>

        <Reveal className="proj-list">
          {PROJECTS.map((p, idx) => (
            <article
              className={`proj${openIdx === idx ? " open" : ""}`}
              key={p.num}
              onClick={onToggle(idx)}
            >
              <div className="proj-head">
                <div className="proj-num">{p.num}</div>
                <div>
                  <div className="proj-title">
                    {p.title} <span className="it">{p.italic}</span>
                  </div>
                  <div className="proj-tag">
                    {p.tagBefore}
                    <span className="accent">{p.tagAccent}</span>
                    {p.tagAfter}
                  </div>
                </div>
                <div className="proj-status">{p.status}</div>
                <div className="proj-toggle">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1V13M1 7H13"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="proj-body">
                <div className="proj-inner">
                  <div className="proj-desc">
                    {p.desc}
                    <div className="proj-tags">
                      {p.chips.map((c) => (
                        <span
                          key={c.text}
                          className={`chip${c.hot ? " hot" : ""}`}
                        >
                          {c.text}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="proj-stats">
                    {p.stats.map((s) => (
                      <div className="stat-line" key={s.k}>
                        <span className="k">{s.k}</span>
                        <span className={`v${s.cls ? " " + s.cls : ""}`}>
                          {s.v}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
