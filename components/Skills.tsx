"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Layout, Server, Sparkles, Terminal } from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    category: "Languages",
    skills: ["Java", "Python", "C", "C++", "JavaScript (ES6+)", "TypeScript", "SQL"],
  },
  {
    icon: Layout,
    category: "Frontend & Mobile",
    skills: ["React.js", "Next.js", "React Native", "Tailwind CSS", "HTML5 & CSS3", "Responsive Design"],
  },
  {
    icon: Server,
    category: "Backend & Systems",
    skills: ["Node.js", "Express.js", "RESTful APIs", "GraphQL", "MongoDB Atlas", "MySQL", "Authentication (JWT)"],
  },
  {
    icon: Sparkles,
    category: "Artificial Intelligence",
    skills: ["Agentic AI", "RAG Systems", "LangChain", "Model Context Protocol (MCP)", "Computer Vision (OpenCV)", "MediaPipe"],
  },
  {
    icon: Terminal,
    category: "DevOps & Tools",
    skills: ["AWS", "Docker", "Git / GitHub", "Vercel", "Postman", "Linux", "Kubernetes"],
  },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      id="skills"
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
          03 // Technical Stack
        </motion.p>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          Skills &amp; Technologies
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
          My Toolkit
        </motion.h2>
      </div>

      {/* Grid of Skill Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((group, idx) => {
          const Icon = group.icon;
          return (
            <motion.div
              key={group.category}
              className="p-6 sm:p-7 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-sm hover:border-[var(--accent)] hover:shadow-md transition-all flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-inter text-base font-semibold text-[var(--text)]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-inter rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
