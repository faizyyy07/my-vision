"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, GraduationCap, Lightbulb, Users, CheckCircle2 } from "lucide-react";

const timeline = [
  {
    icon: Briefcase,
    period: "2024 &mdash; Present",
    badge: "Production Client Work",
    title: "Freelance Software Developer",
    organization: "Independent Practice &bull; Bengaluru",
    description:
      "Partnering with local business clients to deliver high-performance web solutions tailored to specific commercial requirements.",
    highlights: [
      "Engineered responsive modern web interfaces using Next.js, React, and Tailwind CSS",
      "Integrated instant WhatsApp appointment dispatch systems and Google Maps routing",
      "Optimized client websites for multi-device responsiveness, SEO, and fast load speeds",
      "Deployed and maintained production applications via Vercel with zero downtime",
    ],
  },
  {
    icon: GraduationCap,
    period: "2023 &mdash; 2027 (Expected)",
    badge: "Degree Foundation",
    title: "B.E. in Computer Science & Engineering",
    organization: "AMC Engineering College &bull; Visvesvaraya Technological University (VTU)",
    description:
      "Pursuing Bachelor of Engineering with rigorous foundations across algorithmic thinking, database theory, systems, and modern AI.",
    highlights: [
      "Developed backend REST APIs with JWT authentication for faculty evaluation management",
      "Core Foundations: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks",
      "Advanced Subjects: Artificial Intelligence, Cloud Architectures, Compiler Design",
      "Practical Testing: Systematic API testing using Postman, Swagger, and MongoDB Atlas",
    ],
  },
  {
    icon: Lightbulb,
    period: "Engineering Ideathon",
    badge: "Hardware & IoT",
    title: "Stryde: Assistive Mobility Device",
    organization: "Cross-Functional Engineering Collaboration",
    description:
      "Collaborative prototype developed to assist visually and mobility-impaired individuals through proximity detection and haptic alerts.",
    highlights: [
      "Designed sensor integration logic combining ultrasonic distance polling with haptic feedback",
      "Contributed to system ideation, hardware testing, and embedded component selection",
      "Successfully delivered and defended architectural choices before evaluation panels",
    ],
  },
  {
    icon: Users,
    period: "Live Event Volunteering",
    badge: "Leadership & Logistics",
    title: "Ground Operations & Festival Volunteer",
    organization: "Swiggy Food & Music Festival &bull; High-Tempo Productions",
    description:
      "Coordinated live operations, attendee routing, and artist logistics during large-scale public festivals with high footfalls.",
    highlights: [
      "Supported crowd flow management, access badge control, and emergency team communications",
      "Demonstrated calm operational problem-solving and rapid team coordination under pressure",
    ],
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section
      id="experience"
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
          04 // Background &amp; Journey
        </motion.p>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          Experience &amp; Leadership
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
          Experience
        </motion.h2>
      </div>

      {/* Timeline items */}
      <div className="space-y-6 sm:space-y-8">
        {timeline.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className="p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-sm hover:border-[var(--accent)] hover:shadow-md transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] flex items-center justify-center shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h3 className="font-inter text-base sm:text-lg font-semibold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p
                      className="font-inter text-xs text-[var(--text-muted)] mt-0.5"
                      dangerouslySetInnerHTML={{ __html: item.organization }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border)]">
                    {item.badge}
                  </span>
                  <span
                    className="font-mono text-xs text-[var(--accent)] font-semibold shrink-0"
                    dangerouslySetInnerHTML={{ __html: item.period }}
                  />
                </div>
              </div>

              <p className="font-inter text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                {item.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-[var(--border)]">
                {item.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs font-inter text-[var(--text-secondary)]">
                    <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
