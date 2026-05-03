import Reveal from "./Reveal";

interface LogLine {
  ts: string;
  lvl: "info" | "ok" | "warn" | "svc";
  k: string;
  rest: string;
  v?: string;
}

const LOG_LINES: LogLine[] = [
  { ts: "14:02:18.331", lvl: "info", k: "node.js", rest: "runtime started · ", v: "v20.9.0" },
  { ts: "14:02:18.402", lvl: "svc", k: "postgresql", rest: "connection pool ready · ", v: "26 tables loaded" },
  { ts: "14:02:18.512", lvl: "svc", k: "rabbitmq", rest: "declaring ", v: "5 pools × 1000 channels" },
  { ts: "14:02:19.014", lvl: "ok", k: "redis", rest: "cache warm · ", v: "hit-rate 87%" },
  { ts: "14:02:19.220", lvl: "info", k: "aws.eks", rest: "4 pods scheduled · ap-south-1" },
  { ts: "14:02:19.488", lvl: "warn", k: "openai", rest: "retry-after 200ms · backoff engaged" },
  { ts: "14:02:20.101", lvl: "ok", k: "pinecone", rest: "index ", v: "itsbot-prod · 50K vectors" },
  { ts: "14:02:20.554", lvl: "info", k: "twilio", rest: "voice webhook armed · ", v: "+1 channel" },
  { ts: "14:02:21.000", lvl: "ok", k: "all systems · ", rest: "", v: "nominal" },
];

interface StackCat {
  num: string;
  name: string;
  chips: { text: string; hot?: boolean }[];
}

const CATEGORIES: StackCat[] = [
  {
    num: "01 // CORE_LANG",
    name: "Languages & runtimes",
    chips: [
      { text: "Node.js", hot: true },
      { text: "TypeScript", hot: true },
      { text: "React" },
      { text: "Next.js" },
      { text: "GraphQL" },
      { text: "REST" },
    ],
  },
  {
    num: "02 // SYSTEMS",
    name: "Architecture & design",
    chips: [
      { text: "Microservices", hot: true },
      { text: "Event-Driven", hot: true },
      { text: "Distributed" },
      { text: "System Design" },
      { text: "API Design" },
      { text: "Serverless" },
    ],
  },
  {
    num: "03 // QUEUES_RT",
    name: "Streams, queues & realtime",
    chips: [
      { text: "RabbitMQ", hot: true },
      { text: "Redis", hot: true },
      { text: "WebSockets" },
      { text: "WebRTC" },
      { text: "Twilio" },
      { text: "ElevenLabs" },
    ],
  },
  {
    num: "04 // DATA",
    name: "Stores & indices",
    chips: [
      { text: "PostgreSQL", hot: true },
      { text: "MongoDB", hot: true },
      { text: "Pinecone" },
      { text: "Supabase" },
      { text: "Strapi" },
    ],
  },
  {
    num: "05 // CLOUD",
    name: "AWS & DevOps",
    chips: [
      { text: "EC2", hot: true },
      { text: "EKS", hot: true },
      { text: "ECS", hot: true },
      { text: "Lambda" },
      { text: "S3" },
      { text: "CloudWatch" },
      { text: "Docker" },
      { text: "CI/CD" },
      { text: "NGINX" },
    ],
  },
  {
    num: "06 // AUTH_AI_$",
    name: "Auth, AI & payments",
    chips: [
      { text: "OpenAI", hot: true },
      { text: "Claude" },
      { text: "JWT" },
      { text: "OAuth" },
      { text: "Auth0" },
      { text: "Stripe" },
      { text: "Razorpay" },
      { text: "PayPal" },
      { text: "Paddle" },
    ],
  },
];

export default function Stack() {
  return (
    <section className="sec" id="stack">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-num">// 02</div>
          <div className="sec-title">
            the <span className="it">stack</span>
          </div>
          <div className="sec-cmd">
            <span className="accent">$</span> cat ~/.bashrc | grep tools
          </div>
        </Reveal>

        <Reveal className="term">
          <div className="panel-head">
            <div className="dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="title">~/system.log · streaming</span>
            <span className="pid">tail -f</span>
          </div>
          <div className="term-body">
            {LOG_LINES.map((line, i) => (
              <div className="term-line" key={i}>
                <span className="ts">{line.ts}</span>
                <span className={`lvl ${line.lvl}`}>{line.lvl.toUpperCase()}</span>
                <span className="msg">
                  [<span className="k">{line.k}</span>] {line.rest}
                  {line.v ? <span className="v">{line.v}</span> : null}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="stack-grid">
          {CATEGORIES.map((cat) => (
            <div className="stack-cat" key={cat.num}>
              <div className="num">{cat.num}</div>
              <div className="nm">{cat.name}</div>
              <div className="chips">
                {cat.chips.map((c) => (
                  <span
                    key={c.text}
                    className={`chip${c.hot ? " hot" : ""}`}
                  >
                    {c.text}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
