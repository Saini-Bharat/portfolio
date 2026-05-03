"use client";

import { useEffect, useRef, useState } from "react";

const TYPED_WORDS = ["systems.", "pipelines.", "queues.", "platforms.", "systems."];

export default function Hero() {
  const [typed, setTyped] = useState("");
  const [meter, setMeter] = useState(62);

  const wIdx = useRef(0);
  const cIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const w = TYPED_WORDS[wIdx.current];
      if (!deleting.current) {
        cIdx.current += 1;
        setTyped(w.slice(0, cIdx.current));
        if (cIdx.current === w.length) {
          deleting.current = true;
          timer = setTimeout(tick, 2200);
          return;
        }
      } else {
        cIdx.current -= 1;
        setTyped(w.slice(0, cIdx.current));
        if (cIdx.current === 0) {
          deleting.current = false;
          wIdx.current = (wIdx.current + 1) % TYPED_WORDS.length;
        }
      }
      timer = setTimeout(tick, deleting.current ? 50 : 95);
    };

    timer = setTimeout(tick, 95);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setMeter(50 + Math.floor(Math.random() * 30));
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-meta">
          <span className="pill live">PROD · uptime 47d 3h</span>
          <span className="pill">v5.2 · backend-heavy</span>
          <span className="pill">node · postgres · rabbitmq</span>
          <span className="pill">india · GMT+05:30</span>
        </div>

        <h1>
          I architect <span className="it">distributed</span>
          <br />
          backend <span className="accent typed">{typed}</span>
        </h1>

        <div className="hero-grid">
          <p className="hero-bio">
            Senior backend &amp; full-stack engineer with{" "}
            <strong>5+ years</strong> shipping production-grade microservices,
            real-time infrastructure, and AI pipelines. Currently leading a team
            of <strong>seven engineers</strong> on <code>ItsBot</code> — an
            event-driven platform handling{" "}
            <strong>5K–10K interactions/day</strong> across chat, email, and
            voice. I write <strong>Node.js</strong> &amp;{" "}
            <strong>TypeScript</strong>, design schemas before I write a single
            endpoint, and treat infrastructure as a first-class engineering
            problem.
          </p>

          <div className="panel">
            <div className="panel-head">
              <div className="dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="title">live · production_metrics.tsx</span>
              <span className="pid">PID 2317</span>
            </div>
            <div className="live-system">
              <div className="row">
                <span className="k">aws.region</span>
                <span className="v">ap-south-1</span>
              </div>
              <div className="row">
                <span className="k">cluster.health</span>
                <span className="v ok">● healthy</span>
              </div>
              <div className="row">
                <span className="k">queue.rabbitmq</span>
                <span className="v">5 pools × 1000 ch</span>
              </div>
              <div className="row">
                <span className="k">throughput</span>
                <span className="v ok">9,847 req/24h</span>
              </div>
              <div className="row">
                <span className="k">infra.cost</span>
                <span className="v ok">−40% YoY</span>
              </div>
              <div className="row">
                <span className="k">team.size</span>
                <span className="v">7 engineers</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    color: "var(--text-3)",
                    marginBottom: 6,
                  }}
                >
                  <span>cpu.load</span>
                  <span>{meter}%</span>
                </div>
                <div
                  className="meter"
                  style={{ "--w": `${meter}%` } as React.CSSProperties}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flow">
          <div className="flow-head">
            <span className="accent-text">▸</span>
            <span>traffic_flow · live · trigger → queue → worker → response</span>
          </div>
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <defs>
              <marker
                id="ar"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M0,0 L10,5 L0,10 Z" fill="#2a323e" />
              </marker>
              <path
                id="path1"
                d="M 100 60 L 360 60 L 620 40 L 880 60 L 1110 60"
                fill="none"
                stroke="none"
              />
            </defs>
            <g>
              <rect className="flow-node-rect hot" x="20" y="40" width="160" height="40" rx="2" />
              <text className="flow-node-label" x="100" y="65" textAnchor="middle">
                CLIENT · webhook
              </text>
            </g>
            <g>
              <rect className="flow-node-rect" x="280" y="40" width="160" height="40" rx="2" />
              <text className="flow-node-label" x="360" y="65" textAnchor="middle">
                API · node.js
              </text>
            </g>
            <g>
              <rect className="flow-node-rect" x="540" y="20" width="160" height="40" rx="2" />
              <text className="flow-node-label" x="620" y="45" textAnchor="middle">
                RABBITMQ · pool
              </text>
            </g>
            <g>
              <rect className="flow-node-rect" x="540" y="60" width="160" height="40" rx="2" />
              <text className="flow-node-label" x="620" y="85" textAnchor="middle">
                REDIS · cache
              </text>
            </g>
            <g>
              <rect className="flow-node-rect" x="800" y="40" width="160" height="40" rx="2" />
              <text className="flow-node-label" x="880" y="65" textAnchor="middle">
                WORKER · k8s
              </text>
            </g>
            <g>
              <rect className="flow-node-rect hot" x="1040" y="40" width="140" height="40" rx="2" />
              <text className="flow-node-label" x="1110" y="65" textAnchor="middle">
                RAG · pinecone
              </text>
            </g>
            <line className="flow-line" x1="180" y1="60" x2="280" y2="60" />
            <line className="flow-line" x1="440" y1="55" x2="540" y2="40" />
            <line className="flow-line" x1="440" y1="65" x2="540" y2="80" />
            <line className="flow-line" x1="700" y1="40" x2="800" y2="55" />
            <line className="flow-line" x1="700" y1="80" x2="800" y2="65" />
            <line className="flow-line" x1="960" y1="60" x2="1040" y2="60" />

            <circle className="flow-pkt" r="4" cx="0" cy="0">
              <animateMotion dur="6s" repeatCount="indefinite" rotate="auto">
                <mpath href="#path1" />
              </animateMotion>
            </circle>
            <circle className="flow-pkt blue" r="4" cx="0" cy="0">
              <animateMotion dur="6s" begin="1s" repeatCount="indefinite">
                <mpath href="#path1" />
              </animateMotion>
            </circle>
            <circle className="flow-pkt warn" r="4" cx="0" cy="0">
              <animateMotion dur="6s" begin="2.5s" repeatCount="indefinite">
                <mpath href="#path1" />
              </animateMotion>
            </circle>
            <circle className="flow-pkt" r="3" cx="0" cy="0">
              <animateMotion dur="6s" begin="3.8s" repeatCount="indefinite">
                <mpath href="#path1" />
              </animateMotion>
            </circle>
          </svg>
        </div>
      </div>
    </section>
  );
}
