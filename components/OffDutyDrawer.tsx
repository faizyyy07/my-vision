"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Compass, Languages, Users, Flame, Heart, Sparkles } from "lucide-react";

interface OffDutyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const sports = [
  {
    name: "Cricket",
    role: "Top-Order Batsman",
    desc: "Shot timing, reading bowling variations, and maintaining composure in run chases.",
    badge: "Match Focus",
  },
  {
    name: "Snooker & Cue Sports",
    role: "Geometry & Positional Play",
    desc: "Precision angle calculation, cue ball spin control, and calculating two-shot safety positions.",
    badge: "Tactics",
  },
  {
    name: "Badminton",
    role: "Court Agility & Fast Rallies",
    desc: "Explosive lateral footwork, wrist deception, and high-intensity stamina conditioning.",
    badge: "Reflexes",
  },
  {
    name: "Endurance Running",
    role: "Mental Discipline",
    desc: "Morning Bangalore runs for cognitive clarity, breath cadence, and physical endurance.",
    badge: "Stamina",
  },
];

const operations = [
  {
    title: "Swiggy Food & Music Festival",
    location: "Bengaluru",
    role: "Ground Operations & Crowd Volunteer",
    period: "2024",
    desc: "Assisted backstage movement, credential control, and crowd safety routing under high footfalls, maintaining composure in a demanding live public environment.",
  },
  {
    title: "Campus Hackathons & Tech Fests",
    location: "AMC / VTU Bengaluru",
    role: "Event Organizing & Hospitality Liaison",
    period: "2023 &ndash; 2024",
    desc: "Welcomed visiting industry evaluators, managed round schedules, and ensured seamless AV and technical setup.",
  },
];

const languages = [
  { name: "English", level: "Professional & Technical", badge: "Fluent" },
  { name: "Hindi", level: "Conversational & Articulation", badge: "Fluent" },
  { name: "Gujarati", level: "Heritage & Family", badge: "Native" },
  { name: "Kannada", level: "Bengaluru Regional", badge: "Conversational" },
];

export default function OffDutyDrawer({ isOpen, onClose }: OffDutyDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock background scroll when drawer is open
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

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[9000] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Slide-over panel */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 z-[9001] w-full max-w-lg bg-[var(--bg)] border-l border-[var(--border)] shadow-2xl flex flex-col justify-between overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 240 }}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-5 sm:p-6 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] flex items-center justify-center">
                  <Compass size={16} />
                </div>
                <div>
                  <h2 className="font-inter text-base font-semibold text-[var(--text)]">
                    Beyond the Code
                  </h2>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Athletics, Volunteering &amp; Life
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-secondary)] transition-colors"
                aria-label="Close panel"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-5 sm:p-6 space-y-8 flex-1">
              {/* Introduction */}
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)]">
                <p className="font-inter text-sm text-[var(--text-secondary)] leading-relaxed">
                  Engineering doesn&apos;t happen in a vacuum. The discipline of athletics, the composure of live event coordination, and multilingual communication directly shape how I approach software design and problem-solving.
                </p>
              </div>

              {/* Sports & Athletics */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Trophy size={16} className="text-[var(--accent)]" />
                  <h3 className="font-inter text-sm font-semibold text-[var(--text)] uppercase tracking-wider">
                    Sports &amp; Athletics
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sports.map((s) => (
                    <div
                      key={s.name}
                      className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-inter text-xs font-semibold text-[var(--text)]">
                          {s.name}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--accent-subtle)] text-[var(--accent)] font-medium">
                          {s.badge}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[var(--accent)] font-medium">
                        {s.role}
                      </p>
                      <p className="font-inter text-xs text-[var(--text-muted)] leading-relaxed">
                        {s.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Volunteering & Operations */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-[var(--accent)]" />
                  <h3 className="font-inter text-sm font-semibold text-[var(--text)] uppercase tracking-wider">
                    Ground Operations &amp; Volunteering
                  </h3>
                </div>

                <div className="space-y-3">
                  {operations.map((op) => (
                    <div
                      key={op.title}
                      className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-inter text-xs font-semibold text-[var(--text)]">
                          {op.title}
                        </span>
                        <span className="text-[11px] font-mono text-[var(--accent)] font-medium">
                          {op.period}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-[var(--text-secondary)] font-medium">
                        {op.role} &bull; {op.location}
                      </p>
                      <p
                        className="font-inter text-xs text-[var(--text-muted)] leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: op.desc }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Languages size={16} className="text-[var(--accent)]" />
                  <h3 className="font-inter text-sm font-semibold text-[var(--text)] uppercase tracking-wider">
                    Languages Spoken
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {languages.map((l) => (
                    <div
                      key={l.name}
                      className="p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] flex items-center justify-between"
                    >
                      <div>
                        <p className="font-inter text-xs font-semibold text-[var(--text)]">
                          {l.name}
                        </p>
                        <p className="font-mono text-[10px] text-[var(--text-muted)]">
                          {l.level}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border)]">
                        {l.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 sm:p-6 border-t border-[var(--border)] bg-[var(--bg)] text-center">
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Mohammed Faiz &bull; Bengaluru, India
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
