"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail, Phone, FileText, Check, Copy, Send, ExternalLink, ArrowRight, AlertCircle, Info } from "lucide-react";
import ResumeModal from "./ResumeModal";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  // Clipboard States
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<{ message: string; isError?: boolean } | null>(null);

  // Resume Modal State
  const [resumeOpen, setResumeOpen] = useState(false);

  // Form States
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formNotice, setFormNotice] = useState<{ message: string; isSuccess: boolean } | null>(null);

  const emailAddress = "lotiyafaiz@gmail.com";
  const phoneNumber = "+91 9663404058";
  const linkedInUrl = "https://www.linkedin.com/in/mohammed-faiz-827033291";

  // Robust Clipboard Copy Function
  const copyToClipboard = async (text: string, onSuccess: () => void, label: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        onSuccess();
        setCopyFeedback({ message: `${label} copied to clipboard!` });
        setTimeout(() => setCopyFeedback(null), 2500);
      } else {
        // Fallback for non-secure contexts or older browsers
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        textarea.style.top = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textarea);

        if (successful) {
          onSuccess();
          setCopyFeedback({ message: `${label} copied to clipboard!` });
          setTimeout(() => setCopyFeedback(null), 2500);
        } else {
          setCopyFeedback({ message: "Could not auto-copy. Please copy manually.", isError: true });
          setTimeout(() => setCopyFeedback(null), 3500);
        }
      }
    } catch {
      setCopyFeedback({ message: "Clipboard permission denied.", isError: true });
      setTimeout(() => setCopyFeedback(null), 3500);
    }
  };

  const handleCopyEmail = () => {
    copyToClipboard(emailAddress, () => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }, "Email");
  };

  const handleCopyPhone = () => {
    copyToClipboard(phoneNumber, () => {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }, "Phone");
  };

  // Form Validation & Submission
  const validateForm = () => {
    const errors: { name?: string; email?: string; message?: string } = {};

    if (!senderName.trim() || senderName.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!senderEmail.trim() || !emailRegex.test(senderEmail.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (!message.trim() || message.trim().length < 10) {
      errors.message = "Please include a brief message (at least 10 characters).";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setFormNotice(null);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );

    const mailtoUrl = `mailto:${emailAddress}?subject=${subject}&body=${body}`;

    try {
      window.location.href = mailtoUrl;

      setTimeout(() => {
        setIsSubmitting(false);
        setFormNotice({
          message: "Opening your default email client with your pre-filled inquiry. You can review and click Send.",
          isSuccess: true,
        });
      }, 500);
    } catch {
      setIsSubmitting(false);
      setFormNotice({
        message: "Could not open email application automatically. Please send directly to lotiyafaiz@gmail.com.",
        isSuccess: false,
      });
    }
  };

  const contactLinks = [
    {
      title: "Primary Email",
      value: emailAddress,
      href: `mailto:${emailAddress}`,
      icon: Mail,
      action: "copy" as const,
      copied: copiedEmail,
      onAction: handleCopyEmail,
    },
    {
      title: "Phone & WhatsApp",
      value: phoneNumber,
      href: `tel:${phoneNumber.replace(/\s+/g, "")}`,
      icon: Phone,
      action: "copy" as const,
      copied: copiedPhone,
      onAction: handleCopyPhone,
    },
    {
      title: "LinkedIn Profile",
      value: "linkedin.com/in/mohammed-faiz-827033291",
      href: linkedInUrl,
      icon: Linkedin,
      action: "external" as const,
    },
    {
      title: "GitHub Repository",
      value: "github.com/faizyyy07",
      href: "https://github.com/faizyyy07",
      icon: Github,
      action: "external" as const,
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

        {/* Clipboard feedback alert */}
        {copyFeedback && (
          <div
            className={`mb-6 p-3 rounded-xl border text-xs font-mono flex items-center gap-2 ${
              copyFeedback.isError
                ? "border-rose-500/40 bg-rose-500/10 text-rose-500"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-500"
            }`}
          >
            {copyFeedback.isError ? <AlertCircle size={14} /> : <Check size={14} />}
            <span>{copyFeedback.message}</span>
          </div>
        )}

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
                        title={`Copy ${item.title} to clipboard`}
                        aria-label={`Copy ${item.title}`}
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
                        title={`Open ${item.title}`}
                        aria-label={`Open ${item.title}`}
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
                    <p className="font-mono text-xs font-semibold text-[var(--text)]">Official Resume (Print / PDF Download)</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-[var(--text-muted)]" />
              </button>
            </div>
          </div>

          {/* Right Column: Pre-formatted Email Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-sm">
            <h3 className="font-inter text-lg font-semibold text-[var(--text)] mb-1">
              Compose Direct Email
            </h3>
            <p className="font-inter text-xs text-[var(--text-muted)] mb-5">
              Fill in your message details to open a pre-formatted email directly in your email client.
            </p>

            {/* Transparent mailto disclosure */}
            <div className="mb-5 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] flex items-start gap-2.5 text-xs text-[var(--text-secondary)] font-inter">
              <Info size={15} className="text-[var(--accent)] shrink-0 mt-0.5" />
              <span>
                <strong>How this works:</strong> Submitting prepares a pre-filled draft and opens your default email client (e.g., Gmail, Apple Mail, Outlook). Messages are not sent silently through a third-party server.
              </span>
            </div>

            {formNotice && (
              <div
                className={`mb-5 p-3.5 rounded-xl border text-xs font-inter flex items-start gap-2.5 ${
                  formNotice.isSuccess
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                }`}
              >
                {formNotice.isSuccess ? <Check size={16} className="shrink-0 mt-0.5" /> : <AlertCircle size={16} className="shrink-0 mt-0.5" />}
                <span>{formNotice.message}</span>
              </div>
            )}

            <form onSubmit={handleSendMessage} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Alex Sharma"
                    className={`w-full text-sm font-inter p-3 rounded-xl border ${
                      formErrors.name ? "border-rose-500" : "border-[var(--border)]"
                    } bg-[var(--bg)] text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all`}
                  />
                  {formErrors.name && (
                    <p className="text-[11px] font-inter text-rose-500 mt-1">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className={`w-full text-sm font-inter p-3 rounded-xl border ${
                      formErrors.email ? "border-rose-500" : "border-[var(--border)]"
                    } bg-[var(--bg)] text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all`}
                  />
                  {formErrors.email && (
                    <p className="text-[11px] font-inter text-rose-500 mt-1">{formErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-[var(--text-secondary)] mb-1.5">
                  Message / Project Details *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formErrors.message) setFormErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your team, role, or project inquiry..."
                  className={`w-full text-sm font-inter p-3 rounded-xl border ${
                    formErrors.message ? "border-rose-500" : "border-[var(--border)]"
                  } bg-[var(--bg)] text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-all resize-none`}
                />
                {formErrors.message && (
                  <p className="text-[11px] font-inter text-rose-500 mt-1">{formErrors.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-inter text-sm font-semibold hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send size={15} />
                  <span>{isSubmitting ? "Preparing Draft..." : "Compose in Email Client"}</span>
                </button>

                <span className="text-[11px] font-mono text-[var(--text-muted)] text-center sm:text-right">
                  Destination: lotiyafaiz@gmail.com
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Official Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
