"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Printer, ExternalLink, MapPin, Phone, Mail, Globe, Github, Linkedin, Download, FileText } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  // Listen for Escape key to close modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div
        className="resume-modal-overlay fixed inset-0 z-[99990] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <motion.div
          id="printable-resume"
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] p-5 sm:p-8 md:p-10 shadow-2xl"
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header Controls (Hidden during print) */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-[var(--border)] mb-6 sm:mb-8">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]" />
              <p
                id="resume-modal-title"
                className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent)]"
              >
                Mohammed Faiz &bull; Curriculum Vitae
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* PDF Download Option */}
              <a
                href="/resume.pdf"
                download="Mohammed_Faiz_Resume.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] font-mono text-xs text-[var(--text)] hover:bg-[var(--bg-secondary)] hover:border-[var(--accent)] transition-all font-medium"
                title="Download PDF version directly"
              >
                <Download size={13} />
                <span>PDF Download</span>
              </a>

              {/* Standalone HTML Option */}
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] font-mono text-xs text-[var(--text)] hover:bg-[var(--bg-secondary)] hover:border-[var(--accent)] transition-all font-medium"
                title="Open standalone HTML resume in new tab"
              >
                <FileText size={13} />
                <span>HTML</span>
              </a>

              {/* Print / Save A4 Button */}
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent)] text-white font-mono text-xs hover:opacity-90 transition-all font-medium"
                title="Print only this resume formatted for A4"
              >
                <Printer size={13} />
                <span>Print (A4)</span>
              </button>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-secondary)] transition-colors ml-1"
                aria-label="Close resume modal"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Resume Body */}
          <div className="space-y-8 font-inter text-sm">
            {/* Header: Name & Contact Details */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border)]">
              <div>
                <h1 className="font-anton text-3xl sm:text-5xl text-[var(--text)] tracking-tight leading-none">
                  MOHAMMED FAIZ
                </h1>
                <p className="font-mono text-xs sm:text-sm text-[var(--accent)] font-semibold mt-2">
                  Computer Science Engineering Student &bull; Full Stack Developer &bull; AI Builder
                </p>
              </div>

              <div className="font-mono text-xs space-y-1 md:text-right text-[var(--text-secondary)]">
                <p className="flex md:justify-end items-center gap-1.5">
                  <MapPin size={12} className="text-[var(--accent)]" />
                  <span>Bengaluru, Karnataka, India</span>
                </p>
                <p className="flex md:justify-end items-center gap-1.5">
                  <Phone size={12} className="text-[var(--accent)]" />
                  <a href="tel:+919663404058" className="hover:text-[var(--accent)]">+91 9663404058</a>
                </p>
                <p className="flex md:justify-end items-center gap-1.5">
                  <Mail size={12} className="text-[var(--accent)]" />
                  <a href="mailto:lotiyafaiz@gmail.com" className="hover:text-[var(--accent)]">lotiyafaiz@gmail.com</a>
                </p>
                <p className="flex md:justify-end items-center gap-1.5">
                  <Github size={12} className="text-[var(--accent)]" />
                  <a href="https://github.com/faizyyy07" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">github.com/faizyyy07</a>
                </p>
                <p className="flex md:justify-end items-center gap-1.5">
                  <Linkedin size={12} className="text-[var(--accent)]" />
                  <a href="https://www.linkedin.com/in/mohammed-faiz-827033291" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                    linkedin.com/in/mohammed-faiz-827033291
                  </a>
                </p>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="space-y-2">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                01. Professional Summary
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Computer Science Engineering student with hands-on experience in full-stack development, RESTful backend engineering, and applied computer vision. Proficient in developing responsive web platforms and scalable cloud-deployed architectures. Experienced with Agentic AI, LangChain, RAG systems, and software engineering best practices with strong foundations in Data Structures &amp; Algorithms, Database Systems, and Operating Systems.
              </p>
            </div>

            {/* Education */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                02. Education
              </h2>
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-[var(--text)]">
                    Bachelor of Engineering in Computer Science &amp; Engineering
                  </h3>
                  <span className="font-mono text-xs text-[var(--accent)] font-semibold">2023 &ndash; 2027 (Expected)</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  AMC Engineering College &bull; Visvesvaraya Technological University (VTU), Bengaluru
                </p>
                <p className="text-xs text-[var(--text-muted)] pt-1">
                  Relevant Coursework: Data Structures &amp; Algorithms, DBMS, Operating Systems, Computer Networks, Compilers, Artificial Intelligence, Cloud Architectures.
                </p>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                03. Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <p className="font-semibold text-[var(--text)] mb-1">Languages</p>
                  <p className="text-[var(--text-secondary)]">Java, Python, C, C++, JavaScript (ES6+), TypeScript, SQL</p>
                </div>
                <div className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <p className="font-semibold text-[var(--text)] mb-1">Frontend &amp; Mobile</p>
                  <p className="text-[var(--text-secondary)]">React.js, Next.js, React Native, Tailwind CSS, HTML5, CSS3</p>
                </div>
                <div className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <p className="font-semibold text-[var(--text)] mb-1">Backend &amp; Databases</p>
                  <p className="text-[var(--text-secondary)]">Node.js, Express.js, RESTful APIs, GraphQL, MongoDB Atlas, MySQL</p>
                </div>
                <div className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <p className="font-semibold text-[var(--text)] mb-1">AI &amp; DevOps</p>
                  <p className="text-[var(--text-secondary)]">Computer Vision (OpenCV, MediaPipe), LangChain, RAG, Docker, AWS, Git</p>
                </div>
              </div>
            </div>

            {/* Featured Projects */}
            <div className="space-y-4">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                04. Key Projects
              </h2>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-semibold text-[var(--text)]">
                      SignBridge &mdash; Real-Time Sign Language Gesture Recognition
                    </h3>
                    <span className="font-mono text-xs text-[var(--accent)] font-semibold">Python, OpenCV, MediaPipe</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Accessibility tool tracking 21 3D hand keypoints in real time, classifying sequential gestures into full text and synthesized speech with sub-20ms inference latency.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-semibold text-[var(--text)]">
                      CSE Faculty Evaluation &amp; Feedback System
                    </h3>
                    <span className="font-mono text-xs text-[var(--accent)] font-semibold">Node.js, Express, MongoDB</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Secure web platform for departmental faculty evaluations featuring cryptographically guarded student surveys, JWT authentication, and aggregated percentile dashboards.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h3 className="font-semibold text-[var(--text)]">
                      Vizilti &mdash; Salon &amp; Studio Commercial Booking Solution
                    </h3>
                    <span className="font-mono text-xs text-[var(--accent)] font-semibold">Next.js, Tailwind, WhatsApp API</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    Production client application featuring automated WhatsApp appointment dispatch, responsive catalog galleries, and embedded location maps.
                  </p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                05. Work Experience
              </h2>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className="font-semibold text-[var(--text)]">
                    Freelance Software Developer
                  </h3>
                  <span className="font-mono text-xs text-[var(--accent)] font-semibold">2024 &ndash; Present</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Delivered custom web applications for commercial clients in Bengaluru, engineering responsive Next.js interfaces, integrating automated WhatsApp booking dispatch, and optimizing conversion rates with sub-second page loads.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
