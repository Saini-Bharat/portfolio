import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Metric {
  lab: string;
  num: string;
  unit: string;
  sub: string;
  spark?: boolean;
}

const METRICS: Metric[] = [
  { lab: "team.scale", num: "7", unit: "eng", sub: "Engineers led on ItsBot platform." },
  { lab: "infra.cost", num: "−40", unit: "%", sub: "AWS cost reduction post EKS→ECS migration." },
  { lab: "throughput", num: "10K", unit: "/day", sub: "Bot interactions sustained at peak." },
  {
    lab: "automation",
    num: "3×",
    unit: "↑",
    sub: "Productivity gain across client workflows.",
    spark: true,
  },
  {
    lab: "rabbitmq.channels",
    num: "5K",
    unit: "×",
    sub: "5 pools × 1000 channels · trigger-based.",
  },
  {
    lab: "games.ingested",
    num: "350K",
    unit: "+",
    sub: "14-day non-stop run · zero data loss.",
  },
  {
    lab: "api.latency",
    num: "+30",
    unit: "% ↑",
    sub: "API performance gain via caching, indexing.",
  },
  {
    lab: "page.load",
    num: "−37",
    unit: "%",
    sub: "SSR + REST opt on real-estate platform.",
  },
];

const SPARK_HEIGHTS = ["22%", "38%", "30%", "55%", "48%", "70%", "85%", "100%"];

const ArchDiagram = (): ReactNode => (
  <svg viewBox="0 0 1100 360" preserveAspectRatio="xMidYMid meet">
    <rect className="arch-box" x="20" y="20" width="180" height="56" rx="2" />
    <text className="arch-text lab" x="32" y="38">INGRESS</text>
    <text className="arch-text" x="32" y="60">webhook · rest</text>

    <rect className="arch-box lead" x="280" y="20" width="180" height="56" rx="2" />
    <text className="arch-text lab acc" x="292" y="38">GATEWAY · NODE.JS</text>
    <text className="arch-text" x="292" y="60">auth · rate-limit</text>

    <rect className="arch-box lead" x="540" y="120" width="220" height="60" rx="2" />
    <text className="arch-text lab acc" x="552" y="138">RABBITMQ · 5×1000ch</text>
    <text className="arch-text" x="552" y="162">rule engine · trigger-based</text>

    <rect className="arch-box" x="40" y="240" width="160" height="50" rx="2" />
    <text className="arch-text lab" x="52" y="258">SVC · CHAT</text>
    <text className="arch-text" x="52" y="278">websockets</text>

    <rect className="arch-box" x="220" y="240" width="160" height="50" rx="2" />
    <text className="arch-text lab" x="232" y="258">SVC · EMAIL</text>
    <text className="arch-text" x="232" y="278">imap · smtp</text>

    <rect className="arch-box" x="400" y="240" width="160" height="50" rx="2" />
    <text className="arch-text lab" x="412" y="258">SVC · VOICE</text>
    <text className="arch-text" x="412" y="278">twilio · 11labs</text>

    <rect className="arch-box" x="580" y="240" width="160" height="50" rx="2" />
    <text className="arch-text lab" x="592" y="258">RAG · OPENAI</text>
    <text className="arch-text" x="592" y="278">contextual</text>

    <rect className="arch-box" x="800" y="40" width="180" height="50" rx="2" />
    <text className="arch-text lab" x="812" y="58">REDIS</text>
    <text className="arch-text" x="812" y="78">cache · session</text>

    <rect className="arch-box" x="800" y="120" width="180" height="50" rx="2" />
    <text className="arch-text lab" x="812" y="138">MONGODB</text>
    <text className="arch-text" x="812" y="158">primary store</text>

    <rect className="arch-box" x="800" y="200" width="180" height="50" rx="2" />
    <text className="arch-text lab" x="812" y="218">PINECONE</text>
    <text className="arch-text" x="812" y="238">vector index</text>

    <rect className="arch-box" x="800" y="280" width="180" height="50" rx="2" />
    <text className="arch-text lab" x="812" y="298">S3 · CLOUDWATCH</text>
    <text className="arch-text" x="812" y="318">media · obs</text>

    <line className="arch-line flow" x1="200" y1="48" x2="280" y2="48" />
    <line className="arch-line flow" x1="370" y1="76" x2="650" y2="120" />
    <line className="arch-line flow" x1="650" y1="180" x2="120" y2="240" />
    <line className="arch-line flow" x1="650" y1="180" x2="300" y2="240" />
    <line className="arch-line flow" x1="650" y1="180" x2="480" y2="240" />
    <line className="arch-line flow" x1="650" y1="180" x2="660" y2="240" />
    <line className="arch-line" x1="200" y1="265" x2="800" y2="65" />
    <line className="arch-line" x1="380" y1="265" x2="800" y2="145" />
    <line className="arch-line" x1="560" y1="265" x2="800" y2="225" />
    <line className="arch-line" x1="740" y1="265" x2="800" y2="305" />
  </svg>
);

export default function Systems() {
  return (
    <section className="sec" id="systems">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-num">// 01</div>
          <div className="sec-title">
            vital <span className="it">signs</span>
          </div>
          <div className="sec-cmd">
            <span className="accent">$</span> tail -f production.log
          </div>
        </Reveal>

        <Reveal className="metrics">
          {METRICS.map((m) => (
            <div className="metric" key={m.lab}>
              <div className="lab">
                {m.lab} <span className="badge">●</span>
              </div>
              <div className="num">
                {m.num}
                <span className="unit">{m.unit}</span>
              </div>
              <div className="sub">{m.sub}</div>
              {m.spark ? (
                <div className="spark">
                  {SPARK_HEIGHTS.map((h, i) => (
                    <span key={i} style={{ height: h }} />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </Reveal>

        <Reveal className="arch">
          <div className="arch-head">
            <span className="accent">▸</span> system_architecture · itsbot ·
            event-driven
          </div>
          <ArchDiagram />
        </Reveal>
      </div>
    </section>
  );
}
