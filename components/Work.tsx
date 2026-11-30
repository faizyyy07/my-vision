"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Camera, Volume2, CheckCircle2, MessageSquare, Layers, ShieldCheck, ArrowRight, ExternalLink, AlertCircle } from "lucide-react";

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  // Interactive state for Project 01 (SignBridge)
  const [signGesture, setSignGesture] = useState<"hello" | "thankyou" | "help" | "please">("hello");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);

  // Interactive state for Project 02 (CSE Faculty Feedback)
  const [activeTab01, setActiveTab01] = useState<"api" | "dashboard">("api");

  // Interactive state for Project 03 (Vizilti Commercial Salon Booking)
  const [selectedBranch, setSelectedBranch] = useState("Indiranagar Studio");
  const [selectedService, setSelectedService] = useState("Signature Styling");

  // Interactive state for Project 04 (Stryde)
  const [activeSensor, setActiveSensor] = useState<"ultrasonic" | "imu" | "haptic">("ultrasonic");

  const gestureData = {
    hello: {
      title: "Hello // Greeting",
      translation: "Hello! Nice to meet you. How can I assist you today?",
      latency: "14ms inference",
      accuracy: "99.4% confidence",
      vector: "Open palm facing camera, upward fingers",
    },
    thankyou: {
      title: "Thank You // Gratitude",
      translation: "Thank you very much for your time and guidance.",
      latency: "16ms inference",
      accuracy: "98.9% confidence",
      vector: "Fingertips to chin transitioning outward",
    },
    help: {
      title: "Assistance // Help",
      translation: "Excuse me, could you please provide assistance?",
      latency: "15ms inference",
      accuracy: "97.8% confidence",
      vector: "Closed fist on stationary open palm",
    },
    please: {
      title: "Please // Courtesy",
      translation: "Please take your time, no rush at all.",
      latency: "13ms inference",
      accuracy: "99.2% confidence",
      vector: "Flat hand circular motion over chest",
    },
  };

  const handleSpeak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSpeechError("Speech synthesis is not supported in this browser.");
      setTimeout(() => setSpeechError(null), 3500);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      setIsSpeaking(true);
      setSpeechError(null);

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeechError("Audio synthesis was blocked or encountered an issue.");
        setTimeout(() => setSpeechError(null), 3500);
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      setSpeechError("Could not initialize speech synthesis.");
      setTimeout(() => setSpeechError(null), 3500);
    }
  };

  const handleOpenWhatsApp = () => {
    const verifiedPhone = "919663404058";
    const msg = `Hello! I would like to book an appointment for ${selectedService} at your ${selectedBranch}. (Vizilti Portfolio Demo)`;
    const url = `https://wa.me/${verifiedPhone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="work"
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
          02 // Selected Projects
        </motion.p>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          Real-World Systems &amp; Prototypes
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
          Featured Work
        </motion.h2>
      </div>

      {/* Projects Container */}
      <div className="space-y-16 sm:space-y-24">

        {/* ── PROJECT 01: SIGNBRIDGE ── */}
        <motion.div
          className="project-card rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-lg transition-all"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent)]">
                  01 &bull; Computer Vision &amp; AI
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Accessibility Tech
                </span>
              </div>

              <h3 className="font-anton text-2xl sm:text-4xl text-[var(--text)] tracking-tight leading-snug">
                SignBridge: Real-Time Sign Language Translator
              </h3>

              <p className="font-inter text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                SignBridge is an assistive vision system engineered to bridge communication gaps for deaf and hard-of-hearing individuals. Built using Python and OpenCV, it tracks 21 3D hand landmarks in real time and classifies sequential sign language gestures into readable text and synthesized speech.
              </p>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-2">
                <p className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
                  Technical Architecture
                </p>
                <p className="font-inter text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  Leverages MediaPipe Hands and OpenCV for sub-20ms keypoint extraction, running neural gesture classification. Results are streamed directly to the frontend with synchronized text-to-speech feedback.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {["Python", "OpenCV", "MediaPipe", "TensorFlow", "React", "Speech Synthesis", "Sub-20ms Inference"].map((t) => (
                  <span key={t} className="tag-badge">
                    {t}
                  </span>
                ))}
              </div>

              {/* Verified Repository Status (Do not invent unverified repo URLs) */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-secondary)]">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span>Academic Codebase (Available on Request)</span>
                </div>
              </div>
            </div>

            {/* Interactive Simulated Gesture Preview */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex items-center gap-2">
                  <Camera size={16} className="text-[var(--accent)]" />
                  <div>
                    <span className="font-inter text-xs font-semibold text-[var(--text)] block">
                      Gesture Telemetry Simulator
                    </span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)]">
                      Pre-computed Landmark Verification
                    </span>
                  </div>
                </div>

                {/* Gesture Selector Buttons */}
                <div className="flex flex-wrap gap-1">
                  {(["hello", "thankyou", "help", "please"] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setSignGesture(g)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                        signGesture === g
                          ? "bg-[var(--accent)] text-white shadow-sm"
                          : "bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text)] border border-[var(--border)]"
                      }`}
                    >
                      {g.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hand Keypoint Visualizer */}
              <div className="relative rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 sm:p-6 flex flex-col items-center justify-center min-h-[180px]">
                {/* SVG Skeleton */}
                <svg viewBox="0 0 160 120" className="w-32 h-24 text-[var(--accent)] stroke-current opacity-90 my-2">
                  <line x1="80" y1="110" x2="80" y2="75" strokeWidth="2" />
                  <line x1="80" y1="75" x2="50" y2="60" strokeWidth="2" />
                  <line x1="80" y1="75" x2="68" y2="40" strokeWidth="2" />
                  <line x1="80" y1="75" x2="88" y2="35" strokeWidth="2" />
                  <line x1="80" y1="75" x2="108" y2="45" strokeWidth="2" />
                  <line x1="80" y1="75" x2="118" y2="70" strokeWidth="2" />
                  <line x1="50" y1="60" x2="35" y2="45" strokeWidth="2" />
                  <line x1="68" y1="40" x2="65" y2="18" strokeWidth="2" />
                  <line x1="88" y1="35" x2="88" y2="12" strokeWidth="2" />
                  <line x1="108" y1="45" x2="110" y2="22" strokeWidth="2" />
                  <line x1="118" y1="70" x2="128" y2="55" strokeWidth="2" />
                  {[
                    [80, 110], [80, 75], [50, 60], [35, 45],
                    [68, 40], [65, 18], [88, 35], [88, 12],
                    [108, 45], [110, 22], [118, 70], [128, 55],
                  ].map(([cx, cy], idx) => (
                    <circle key={idx} cx={cx} cy={cy} r="3" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
                  ))}
                </svg>

                <p className="text-[11px] font-mono text-[var(--text-muted)] text-center mt-2">
                  Vector: {gestureData[signGesture].vector}
                </p>
              </div>

              {/* Translation Output Card */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {gestureData[signGesture].title}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]">
                    <span>{gestureData[signGesture].latency}</span>
                    <span>&bull;</span>
                    <span className="text-emerald-500 font-medium">{gestureData[signGesture].accuracy}</span>
                  </div>
                </div>

                <p className="font-inter text-sm sm:text-base font-medium text-[var(--text)] italic bg-[var(--bg-secondary)] p-3 rounded-lg border border-[var(--border)]">
                  &ldquo;{gestureData[signGesture].translation}&rdquo;
                </p>

                {speechError && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-500 font-inter">
                    <AlertCircle size={13} />
                    <span>{speechError}</span>
                  </div>
                )}

                <button
                  onClick={() => handleSpeak(gestureData[signGesture].translation)}
                  disabled={isSpeaking}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-[var(--accent)] text-white text-xs font-inter font-semibold hover:opacity-90 active:scale-95 transition-all disabled:opacity-50"
                  aria-label="Test Speech Synthesis Audio"
                >
                  <Volume2 size={14} />
                  <span>{isSpeaking ? "Speaking Output..." : "Test Speech Synthesis"}</span>
                </button>

                {/* Clear Simulation Disclosure */}
                <p className="text-[11px] font-inter text-[var(--text-muted)] leading-relaxed pt-1 border-t border-[var(--border)]">
                  <strong>Notice:</strong> This simulation illustrates the keypoint geometry and latency response modeled in Python &amp; MediaPipe. It runs client-side without requiring camera permissions.
                </p>
              </div>
            </div>
          </div>
        </motion.div>


        {/* ── PROJECT 02: CSE FACULTY FEEDBACK SYSTEM ── */}
        <motion.div
          className="project-card rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-lg transition-all"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent)]">
                  02 &bull; Full-Stack &amp; Security
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Academic Platform
                </span>
              </div>

              <h3 className="font-anton text-2xl sm:text-4xl text-[var(--text)] tracking-tight leading-snug">
                CSE Faculty Evaluation &amp; Feedback System
              </h3>

              <p className="font-inter text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                A confidential, authenticated feedback and performance analytics system built for the Computer Science &amp; Engineering Department. Designed to replace insecure paper surveys with cryptographically verified, role-governed digital evaluations.
              </p>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-2">
                <p className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
                  Engineering Highlights
                </p>
                <ul className="space-y-1.5 font-inter text-xs sm:text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>JWT-based student &amp; faculty sessions with strict rate-limiting and route guards.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>MongoDB aggregation pipelines computing department-wide percentiles and metrics.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>Automated CSV/PDF evaluation reports generated for accreditation audits.</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {["Node.js", "Express", "MongoDB Atlas", "JWT Auth", "RESTful APIs", "React", "Postman", "Role-Based Access"].map((t) => (
                  <span key={t} className="tag-badge">
                    {t}
                  </span>
                ))}
              </div>

              {/* Verified Repository Status */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-secondary)]">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>Institutional Repository (Internal Departmental Access)</span>
                </div>
              </div>
            </div>

            {/* Interactive Tab Preview: Architecture vs API Response */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-inter text-xs font-semibold text-[var(--text)]">
                  System Architecture Preview
                </span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setActiveTab01("api")}
                    className={`px-3 py-1 rounded-md text-xs font-mono transition-all ${
                      activeTab01 === "api"
                        ? "bg-[var(--accent)] text-white font-semibold"
                        : "bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)]"
                    }`}
                  >
                    REST Endpoint
                  </button>
                  <button
                    onClick={() => setActiveTab01("dashboard")}
                    className={`px-3 py-1 rounded-md text-xs font-mono transition-all ${
                      activeTab01 === "dashboard"
                        ? "bg-[var(--accent)] text-white font-semibold"
                        : "bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)]"
                    }`}
                  >
                    Faculty Metrics
                  </button>
                </div>
              </div>

              {activeTab01 === "api" ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 font-mono text-xs overflow-x-auto space-y-2">
                  <p className="text-[var(--text-muted)] font-semibold">{"// POST /api/v1/evaluations/submit"}</p>
                  <pre className="text-[var(--text)] leading-relaxed">{`{
  "department": "Computer Science & Engineering",
  "facultyId": "FAC_CSE_2026_09",
  "semester": 6,
  "metrics": {
    "subjectKnowledge": 4.9,
    "conceptualClarity": 4.8,
    "practicalGuidance": 4.7
  },
  "status": "ANONYMOUS_VERIFIED",
  "hash": "8f4e2b...e61a"
}`}</pre>
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-[var(--text-secondary)]">Department Aggregate Score</span>
                    <span className="font-bold text-emerald-500">4.82 / 5.00</span>
                  </div>
                  <div className="w-full bg-[var(--bg-secondary)] h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: "96.4%" }} />
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]">
                      <p className="text-[var(--text-muted)]">Verified Responses</p>
                      <p className="font-bold text-[var(--text)] mt-0.5">384 Submissions</p>
                    </div>
                    <div className="p-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]">
                      <p className="text-[var(--text-muted)]">Anonymity Guard</p>
                      <p className="font-bold text-emerald-500 mt-0.5">Zero Student ID PII</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>


        {/* ── PROJECT 03: VIZILTI COMMERCIAL SALON BOOKING SOLUTION ── */}
        <motion.div
          className="project-card rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-lg transition-all"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent)]">
                  03 &bull; Production Freelance
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Commercial Web Application
                </span>
              </div>

              <h3 className="font-anton text-2xl sm:text-4xl text-[var(--text)] tracking-tight leading-snug">
                Vizilti: Commercial Salon &amp; Studio Solution
              </h3>

              <p className="font-inter text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                A custom production website designed and deployed for Vizilti, a modern styling studio in Bengaluru. Engineered to maximize appointment conversions through direct WhatsApp booking integration, service catalogs, and embedded Google Maps direction routing.
              </p>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-2">
                <p className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
                  Business Impact
                </p>
                <p className="font-inter text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  Eliminated booking drop-offs by converting static forms into pre-formatted, one-tap WhatsApp inquiries with exact branch, stylist service, and time preference.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {["Next.js", "React", "Tailwind CSS", "WhatsApp API", "Mobile Responsive", "Vercel", "Client Engineering"].map((t) => (
                  <span key={t} className="tag-badge">
                    {t}
                  </span>
                ))}
              </div>

              {/* Verified Repository Status */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-secondary)]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>Commercial Client Project (Proprietary)</span>
                </div>
              </div>
            </div>

            {/* Interactive WhatsApp Booking Flow Demo (Connected to verified number +91 9663404058) */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-emerald-500" />
                  <span className="font-inter text-xs font-semibold text-[var(--text)]">
                    Vizilti WhatsApp Booking Flow
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">Verified +91 9663404058</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-mono text-[var(--text-muted)] mb-1">Select Branch</label>
                  <select
                    value={selectedBranch}
                    onChange={(e) => setSelectedBranch(e.target.value)}
                    className="w-full text-xs font-inter p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option>Indiranagar Studio</option>
                    <option>Koramangala Flagship</option>
                    <option>Whitefield Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[var(--text-muted)] mb-1">Select Service</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full text-xs font-inter p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] focus:outline-none focus:border-[var(--accent)]"
                  >
                    <option>Signature Styling</option>
                    <option>Hair Spa &amp; Treatment</option>
                    <option>Facial &amp; Skin Consultation</option>
                  </select>
                </div>

                {/* Pre-formatted Message Card */}
                <div className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] space-y-1">
                  <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Generated WhatsApp Message:</span>
                  <p className="font-inter text-xs text-[var(--text-secondary)] italic">
                    &ldquo;Hello! I would like to book an appointment for {selectedService} at your {selectedBranch}. (Vizilti Portfolio Demo)&rdquo;
                  </p>
                </div>

                {/* Real WhatsApp dispatch using verified number */}
                <button
                  onClick={handleOpenWhatsApp}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-inter font-semibold transition-all active:scale-95 shadow-sm"
                  title="Opens WhatsApp with pre-filled message"
                >
                  <MessageSquare size={14} />
                  <span>Open WhatsApp Booking (+91 9663404058)</span>
                </button>

                <p className="text-[10px] font-mono text-[var(--text-muted)] text-center">
                  Opens a direct WhatsApp chat pre-filled with the selected branch and service.
                </p>
              </div>
            </div>
          </div>
        </motion.div>


        {/* ── PROJECT 04: STRYDE SMART MOBILITY CANE ── */}
        <motion.div
          className="project-card rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8 md:p-10 shadow-sm hover:shadow-lg transition-all"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent)]">
                  04 &bull; Ideathon Innovation
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Hardware &amp; IoT Prototype
                </span>
              </div>

              <h3 className="font-anton text-2xl sm:text-4xl text-[var(--text)] tracking-tight leading-snug">
                Stryde: Smart Assistive Mobility Device
              </h3>

              <p className="font-inter text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                An intelligent assistive mobility system conceptualized during a competitive engineering ideathon. Integrates ultrasonic distance sensors and an IMU orientation module to provide tactile haptic alerts for visually and mobility-impaired individuals.
              </p>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] space-y-2">
                <p className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
                  Ideathon Defense &amp; Prototyping
                </p>
                <p className="font-inter text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  Collaborated within a multidisciplinary engineering team to architect real-time sensor polling, battery-efficient micro-controller logic, and ergonomic physical casing, presenting and defending the project before faculty evaluators.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {["Embedded C++", "Ultrasonic Sensors", "Haptic Feedback", "Hardware Testing", "Ideathon Presentation"].map((t) => (
                  <span key={t} className="tag-badge">
                    {t}
                  </span>
                ))}
              </div>

              {/* Verified Status */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-secondary)]">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  <span>Ideathon Prototype &bull; Hardware Firmware &amp; Schematics</span>
                </div>
              </div>
            </div>

            {/* Sensor Telemetry Visualizer */}
            <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <span className="font-inter text-xs font-semibold text-[var(--text)]">
                  Telemetry &amp; Sensor Module
                </span>
                <div className="flex gap-1.5">
                  {(["ultrasonic", "imu", "haptic"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setActiveSensor(s)}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all ${
                        activeSensor === s
                          ? "bg-[var(--accent)] text-white font-semibold"
                          : "bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)]"
                      }`}
                    >
                      {s.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 space-y-3">
                {activeSensor === "ultrasonic" && (
                  <div className="space-y-2 text-xs font-mono">
                    <p className="text-[var(--accent)] font-semibold">Ultrasonic Distance Echo (HC-SR04)</p>
                    <p className="text-[var(--text-secondary)]">Range: 2cm &ndash; 400cm &bull; Sampling: 40Hz</p>
                    <div className="p-3 rounded-lg bg-[var(--bg-secondary)] text-[var(--text)]">
                      Obstacle Distance: <span className="font-bold text-emerald-500">42 cm</span> (Zone: Immediate Warning)
                    </div>
                  </div>
                )}
                {activeSensor === "imu" && (
                  <div className="space-y-2 text-xs font-mono">
                    <p className="text-[var(--accent)] font-semibold">6-Axis Gyro &amp; Accelerometer (MPU6050)</p>
                    <p className="text-[var(--text-secondary)]">Detects sudden angular tilt or loss of user balance</p>
                    <div className="p-3 rounded-lg bg-[var(--bg-secondary)] text-[var(--text)]">
                      Pitch: 4.2&deg; &bull; Roll: -1.8&deg; &bull; Fall Vector: <span className="font-bold text-emerald-500">STABLE</span>
                    </div>
                  </div>
                )}
                {activeSensor === "haptic" && (
                  <div className="space-y-2 text-xs font-mono">
                    <p className="text-[var(--accent)] font-semibold">ERM Vibration Motor &amp; Alert Logic</p>
                    <p className="text-[var(--text-secondary)]">Non-auditory tactile alerts varying in frequency</p>
                    <div className="p-3 rounded-lg bg-[var(--bg-secondary)] text-[var(--text)]">
                      Vibration Profile: <span className="font-bold text-[var(--accent)]">High-Duty Pulse (300ms)</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── VERIFIED OPEN SOURCE REPOSITORY: MY-VISION PORTFOLIO ── */}
        <div className="p-6 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">Verified Open Source Repository</span>
            <h4 className="font-inter text-base font-semibold text-[var(--text)] mt-1">faizyyy07 / my-vision</h4>
            <p className="font-inter text-xs text-[var(--text-secondary)] mt-0.5">
              The complete Next.js, TypeScript &amp; Tailwind CSS source code for this portfolio website.
            </p>
          </div>
          <a
            href="https://github.com/faizyyy07/my-vision"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--text)] text-[var(--bg)] font-inter text-xs font-semibold hover:opacity-90 transition-all shrink-0 shadow-sm"
          >
            <span>View Verified Repository</span>
            <ExternalLink size={14} />
          </a>
        </div>

      </div>
    </section>
  );
}
