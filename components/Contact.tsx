"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail, Phone, FileText, Check, Copy, Send, ExternalLink, ArrowRight } from "lucide-react";
import ResumeModal from "./ResumeModal";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sentMessage, setSentMessage] = useState(false);

  const emailAddress = "lotiyafaiz@gmail.com";
  const phoneNumber = "+91 9663404058";
  const linkedInUrl = "https://www.linkedin.com/in/mohammed-faiz-827033291";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phoneNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${senderName || "Not provided"}\nEmail: ${senderEmail || "Not provided"}\n\nMessage:\n${message}`
    );
    window.open(`mailto:${emailAddress}?subject=${subject}&body=${body}`, "_blank");

    setSentMessage(true);
    setTimeout(() => {
      setSentMessage(false);
      setSenderName("");
      setSenderEmail("");
      setMessage("");
    }, 3000);
  };

  const contactLinks = [
    {
      title: "Primary Email",
      value: emailAddress,
      href: `mailto:${emailAddress}`,
      icon: Mail,
      action: "copy",
      copied: copiedEmail,
      onAction: handleCopyEmail,
    },
    {
      title: "Phone & WhatsApp",
      value: phoneNumber,
      href: `tel:${phoneNumber.replace(/\s+/g, "")}`,
      icon: Phone,
      action: "copy",
      copied: copiedPhone,
      onAction: handleCopyPhone,
    },
    {
      title: "LinkedIn Profile",
      value: "linkedin.com/in/mohammed-faiz-827033291",
      href: linkedInUrl,
      icon: Linkedin,
      action: "external",
    },
    {
      title: "GitHub Repository",
      value: "github.com/faizyyy07",
      href: "https://github.com/faizyyy07",
      icon: Github,
      action: "external",
    },
  ];

  return (
    <>
      <section
        id="contact"
        ref={ref}
        className="relative py-20 sm:py-28 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto w-full border-t border-[var(--border)]"
      >
        {/* Subhead */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <motion.p
            className="font-mono text-xs tracking-widest uppercase text-[var(--accent)] font-semibold"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            06 // Get In Touch
          </motion.p>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            Open for Opportunities
          </span>
        </div>

        {/* Heading */}
        <div className="overflow-hidden mb-12 sm:mb-16">
          <motion.h2
            className="section-heading text-[var(--text)]"
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Let&apos;s Build Together
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Info & Links */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-inter text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              I am currently seeking software engineering roles, full-stack development opportunities, and AI project collaborations. Feel free to reach out directly via email, phone, or LinkedIn.
            </p>

            <div className="space-y-3">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-all shadow-sm"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-9 h-9 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] flex items-center justify-center shrink-0">
                        <Icon size={17} />
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-inter text-xs text-[var(--text-muted)] font-medium">
                          {item.title}
                        </p>
                        <a
                          href={item.href}
                          target={item.action === "external" ? "_blank" : undefined}
                          rel={item.action === "external" ? "noopener noreferrer" : undefined}
                          className="font-mono text-xs font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors truncate block"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>

                    {item.action === "copy" ? (
                      <button
                        onClick={item.onAction}
                        className="px-2.5 py-1.5 rounded-lg border border-[var(--border)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--bg-secondary)] transition-all shrink-0 flex items-center gap-1.5"
                        title="Copy to clipboard"
                      >
                        {item.copied ? (
                          <>
                            <Check size={12} className="text-emerald-500" />
                            <span className="text-emerald-500 font-semibold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors shrink-0"
                        title="Open link"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                );
              })}

              {/* View Resume Button Card */}
              <button
                onClick={() => setResumeOpen(true)}
                className="w-full p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] flex items-center justify-between gap-3 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all text-left shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent)] text-white flex items-center justify-center shrink-0">
                    <FileText size={17} />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-[var(--text-muted)] font-medium">Curriculum Vitae</p>
                    <p className="font-mono text-xs font-semibold text-[var(--text)]">Official Resume (PDF &amp; Print)</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-[var(--text-muted)]" />
              </button>
            </div>
          </div>

          {/* Right Column: Direct Quick Message Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-sm">
            <h3 className="font-inter text-lg font-semibold text-[var(--text)] mb-1">
              Send a Direct Message
            </h3>
            <p className="font-inter text-xs text-[var(--text-muted)] mb-6">
              Fills in a pre-formatted email to reach my inbox directly.
            </p>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex Sharma"
                    className="w-full text-sm font-inter p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full text-sm font-inter p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                  Message / Project Details *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your team, role, or project..."
                  className="w-full text-sm font-inter p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-inter text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Send size={15} />
                <span>{sentMessage ? "Opening Email Client..." : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Official Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
