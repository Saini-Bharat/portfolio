"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#systems", label: "systems" },
  { href: "#stack", label: "stack" },
  { href: "#arc", label: "arc" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="bar">
      <div className="bar-row">
        <span className="prompt">~/</span>
        <span className="cwd">bharat.saini</span>
        <span className="status">
          <span className="dot"></span>system online
        </span>
        <div className="links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "≡"}
        </button>
      </div>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
