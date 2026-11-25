"use client";

import { Github, Linkedin, Mail, ArrowUp, Phone } from "lucide-react";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg)] px-5 sm:px-8 md:px-12 py-12 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Left: wordmark + tagline */}
        <div>
          <span className="font-anton text-2xl sm:text-3xl tracking-tight text-[var(--text)]">
            FAIZ<span className="text-[var(--accent)]">.</span>
          </span>
          <p className="font-mono text-xs text-[var(--text-muted)] mt-1">
            Engineering Meets Design &bull; Class of 2027
          </p>
        </div>

        {/* Center: copyright & location */}
        <div className="text-left md:text-center font-mono text-xs text-[var(--text-muted)]">
          <p>&copy; {new Date().getFullYear()} Mohammed Faiz. All rights reserved.</p>
          <p className="text-[11px] opacity-75 mt-0.5">Bengaluru, Karnataka, India</p>
        </div>

        {/* Right: social links + back to top */}
        <div className="flex items-center gap-4 sm:gap-6 self-start md:self-auto">
          <a
            href="https://github.com/faizyyy07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/mohammed-faiz-827033291"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:lotiyafaiz@gmail.com"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1"
            aria-label="Send Email"
          >
            <Mail size={18} />
          </a>
          <a
            href="tel:+919663404058"
            className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors p-1"
            aria-label="Phone"
          >
            <Phone size={18} />
          </a>

          {/* Back to top button */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-1.5 font-mono text-xs rounded-lg border border-[var(--border)] px-3 py-1.5 text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-all ml-2"
          >
            <ArrowUp size={13} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
