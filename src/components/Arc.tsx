import Reveal from "./Reveal";

interface Job {
  when: string;
  now?: boolean;
  role: string;
  italic: string;
  org: string;
  context: string;
  blurb: string;
  loc: string;
}

const JOBS: Job[] = [
  {
    when: "NOV 2023 → PRESENT",
    now: true,
    role: "Team Lead",
    italic: "— Products",
    org: "Eminence Technology",
    context: "ItsBot · chatbot · voice · automation",
    blurb:
      "Lead 7 engineers building & scaling ItsBot across 10+ client deployments. Own AWS infra (EC2 → EKS → ECS, S3, CloudWatch), cut costs ~40%, drove 3× automation gains. Contribute to presales & technical client discussions.",
    loc: "Mohali, IN",
  },
  {
    when: "DEC 2022 → OCT 2023",
    role: "Sr. Software Dev",
    italic: "— Frontend Lead",
    org: "August Infotech",
    context: "Real-estate inventory + society mgmt",
    blurb:
      "Led inventory + society management platforms for a major real-estate client. Serverless backend on AWS Lambda, API Gateway & S3. SSR + perf opt cut load times ~37%.",
    loc: "Mohali, IN",
  },
  {
    when: "JUN — DEC 2022",
    role: "Software",
    italic: "Developer",
    org: "Wits Innovation Lab",
    context: "MERN · GraphQL · AR/XR",
    blurb:
      "Built MERN apps with GraphQL APIs, reducing over-fetching. Authored a React Native NPM package for reusable mobile components. Contributed to AR/XR backend services.",
    loc: "India",
  },
  {
    when: "AUG 2021 → MAR 2022",
    role: "Research",
    italic: "Intern",
    org: "Samsung R&D Institute",
    context: "Deep learning · PenUp",
    blurb:
      "Developed a deep-learning recommendation system using 10K+ samples for user classification on Samsung PenUp.",
    loc: "India",
  },
];

export default function Arc() {
  return (
    <section className="sec" id="arc">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-num">// 03</div>
          <div className="sec-title">
            the <span className="it">arc</span>
          </div>
          <div className="sec-cmd">
            <span className="accent">$</span> git log --oneline
          </div>
        </Reveal>

        <Reveal className="arc-list">
          {JOBS.map((job) => (
            <div className={`arc-row${job.now ? " now" : ""}`} key={job.org + job.when}>
              <div className="when">
                {job.when}
                {job.now ? <><br /><span className="now-tag">● live</span></> : null}
              </div>
              <div>
                <div className="role">
                  {job.role} <span className="it">{job.italic}</span>
                </div>
                <div className="org">
                  {job.org} <span className="arrow">→</span> {job.context}
                </div>
                <p className="blurb">{job.blurb}</p>
              </div>
              <div className="loc">{job.loc}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
