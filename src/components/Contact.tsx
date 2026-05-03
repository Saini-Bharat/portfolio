import Reveal from "./Reveal";

const EMAIL = "bharatskataria@gmail.com";
const PHONE_DISPLAY = "+91 · 63751 66285";
const PHONE_LINK = "+916375166285";
const LINKEDIN = "https://www.linkedin.com/in/bharat-saini";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal>
          <div className="lead">// 05 — open a connection</div>
          <h2>
            Got a system <span className="it">that needs</span>
            <br />
            scaling? <span className="accent">Let&apos;s talk.</span>
          </h2>
          <a href={`mailto:${EMAIL}`} className="mail-link">
            <span>{EMAIL}</span>
            <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 15L15 5M15 5H7M15 5V13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </a>
          <div className="contact-meta">
            <div>
              <span className="lab">// direct</span>
              <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
            </div>
            <div>
              <span className="lab">// network</span>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                linkedin.com/in/bharat-saini
              </a>
            </div>
            <div>
              <span className="lab">// status</span>open · remote · relocation
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
