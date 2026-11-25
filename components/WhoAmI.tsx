"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Cpu, GraduationCap, MapPin, Sparkles, Layers, Terminal, Briefcase } from "lucide-react";

export default function WhoAmI() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Engineering",
      desc: "Developing fast, responsive web applications using React, Next.js, TypeScript, and modern state architectures.",
    },
    {
      icon: Cpu,
      title: "Backend & Systems",
      desc: "Architecting RESTful APIs, authentication workflows, MongoDB/MySQL schemas, and clean server-side validation.",
    },
    {
      icon: Sparkles,
      title: "AI & Computer Vision",
      desc: "Building practical AI solutions — from real-time gesture tracking with OpenCV & MediaPipe to RAG and LLM agents.",
    },
    {
      icon: GraduationCap,
      title: "B.E. Computer Science",
      desc: "Pursuing Computer Science & Engineering at AMC Engineering College (VTU) with rigorous foundations in DSA and OS.",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 sm:py-28 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto w-full border-t border-[var(--border)]"
    >
      {/* Section Subhead */}
      <div className="flex items-center justify-between mb-8 sm:mb-12">
        <motion.p
          className="font-mono text-xs tracking-widest uppercase text-[var(--accent)] font-semibold"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          01 // About Me
        </motion.p>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          Bengaluru, India
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column: Heading + Narrative */}
        <div className="lg:col-span-6 space-y-6">
          <div className="overflow-hidden">
            <motion.h2
              className="section-heading text-[var(--text)]"
              initial={{ y: "100%" }}
              animate={inView ? { y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Who Am I?
            </motion.h2>
          </div>

          <div className="space-y-4 font-inter text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            <p>
              I&apos;m <strong className="text-[var(--text)] font-semibold">Mohammed Faiz</strong>, a Computer Science Engineering student and developer based in Bengaluru.
            </p>
            <p>
              My journey in software engineering is driven by genuine curiosity and the thrill of turning ideas into functional, production-ready software. Whether it&apos;s crafting pixel-perfect interfaces that feel snappy on every device, building resilient backend microservices, or training computer vision models to decode sign language in real time — I care deeply about craft, speed, and real human utility.
            </p>
            <p>
              Beyond the terminal, I believe software engineering is fundamentally about empathy and collaboration. From client freelance projects to ideathon prototypes and organizing high-tempo cultural festivals, I bring calm problem-solving and dedication to every team I join.
            </p>
          </div>

          {/* Quick Info Tags */}
          <div className="pt-2 flex flex-wrap gap-2">
            {[
              "Problem Solver",
              "Next.js & TypeScript",
              "Python & Computer Vision",
              "REST APIs & MongoDB",
              "Ideathon Finalist",
              "Class of 2027",
            ].map((tag) => (
              <span key={tag} className="tag-badge">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: 4 Focus Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-sm hover:border-[var(--accent)] hover:shadow-md transition-all flex flex-col justify-between"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-subtle)] text-[var(--accent)] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-inter text-base font-semibold text-[var(--text)] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-inter text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
