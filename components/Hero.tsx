"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, FileText, Github, Linkedin, Mail, ExternalLink, Sparkles } from "lucide-react";
import ResumeModal from "./ResumeModal";

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="hero"
        ref={ref}
        className="relative min-h-[92vh] flex flex-col justify-between pt-32 pb-12 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto w-full"
      >
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[var(--accent)] opacity-[0.04] dark:opacity-[0.08] blur-[120px] rounded-full pointer-events-none" />

        {/* Top Meta Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 z-10 w-full">
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
              Available for Software Engineering &amp; AI Roles
            </span>
          </div>

          {/* Location & Institution */}
          <p className="font-mono text-xs text-[var(--text-muted)] flex items-center gap-1.5">
            <span>Bengaluru, India</span>
            <span>&bull;</span>
            <span>AMC Engineering College (VTU)</span>
          </p>
        </div>

        {/* Center Main Stage: MOHD FAIZ */}
        <motion.div style={{ y, opacity }} className="my-auto py-8 sm:py-12 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs sm:text-sm tracking-widest text-[var(--accent)] font-semibold uppercase mb-3">
              Hello, world. I&apos;m
            </p>
          </motion.div>

          {/* FRONT PAGE: MOHD FAIZ */}
          <motion.h1
            className="hero-name text-[var(--text)] tracking-tight leading-none mb-4 select-none"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            MOHD FAIZ
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2"
          >
            <div className="max-w-2xl">
              <h2 className="hero-subtitle text-[var(--text-secondary)] font-normal mb-3">
                Software Engineer &nbsp;&bull;&nbsp; Full Stack Developer &nbsp;&bull;&nbsp; AI Builder
              </h2>
              <p className="font-inter text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Building scalable web architectures, resilient backend microservices, and applied AI applications.
                Passionate about clean code, intuitive human interfaces, and computer vision systems.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
              <button
                onClick={scrollToWork}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--text)] text-[var(--bg)] font-inter text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>View Projects</span>
                <ArrowDown size={15} />
              </button>

              <button
                onClick={() => setResumeOpen(true)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text)] font-inter text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <FileText size={15} />
                <span>Resume</span>
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Social Links & Scroll Indicator */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-[var(--border)] z-10 w-full">
          {/* Social Links */}
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/faizyyy07"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5 text-xs font-mono font-medium"
            >
              <Github size={15} />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-faiz-827033291"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5 text-xs font-mono font-medium"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:lotiyafaiz@gmail.com"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5 text-xs font-mono font-medium"
            >
              <Mail size={15} />
              <span>Email</span>
            </a>
          </div>

          {/* Interactive Scroll Prompt */}
          <button
            onClick={scrollToWork}
            className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={13} className="animate-bounce" />
          </button>
        </div>
      </section>

      {/* Official Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
