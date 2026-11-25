"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronDown, ChevronUp, Sparkles, Terminal, Code2, Database } from "lucide-react";

interface TopicItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  insights: string[];
  codeSnippet: string;
}

const topics: TopicItem[] = [
  {
    id: "01",
    name: "Agentic AI & Multi-Agent Planning",
    category: "Autonomous Systems",
    summary:
      "Investigating multi-step autonomous agent architectures where language models act as planners, decomposing complex goals into verifiable tool executions and cyclic verification loops.",
    insights: [
      "Benchmarked deterministic ReAct execution loops vs hierarchical supervisor swarms.",
      "Optimized prompt compression and tool call filtering to preserve context windows.",
      "Designed automatic rollback checkpoints for multi-file autonomous code generation.",
    ],
    codeSnippet: `const plan = await agent.decompose(userGoal);
for (const step of plan.steps) {
  const result = await toolRunner.execute(step);
  if (!verifier.validate(result)) {
    await agent.replan(step, result.error);
  }
}`,
  },
  {
    id: "02",
    name: "Model Context Protocol (MCP)",
    category: "Protocol Standards",
    summary:
      "Experimenting with the open Model Context Protocol to decouple model intelligence from bespoke tool integration layers, databases, and local filesystem APIs.",
    insights: [
      "Constructed a local stdio MCP server for SQLite, MongoDB, and filesystem introspection.",
      "Evaluated standardized transport protocols (stdio vs SSE) for local agent execution.",
      "Implemented schema validation for dynamic agent tool registration.",
    ],
    codeSnippet: `server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    { name: "query_database", description: "Safe read-only execution" }
  ]
}));`,
  },
  {
    id: "03",
    name: "Hybrid Retrieval-Augmented Generation (RAG)",
    category: "Knowledge Systems",
    summary:
      "Engineering hybrid search pipelines that combine dense vector semantic embeddings with sparse keyword BM25 retrieval for high-accuracy document grounding.",
    insights: [
      "Evaluated chunking strategies: 300 vs 600 tokens with 15% semantic overlap.",
      "Applied Reciprocal Rank Fusion (RRF) to blend vector and BM25 rank lists.",
      "Integrated Cross-Encoder re-ranking to prune irrelevant context and reduce hallucination.",
    ],
    codeSnippet: `const denseHits = await vectorIndex.search(query, 10);
const sparseHits = await bm25Index.search(query, 10);
const blended = reciprocalRankFusion([denseHits, sparseHits]);`,
  },
  {
    id: "04",
    name: "LangGraph Cyclic Agent Workflows",
    category: "Orchestration",
    summary:
      "Building cyclic state machines with LangGraph to support persistent conversation memory, human-in-the-loop validation, and self-correcting code generation.",
    insights: [
      "Modeled deliberation loops with explicit branch termination criteria.",
      "Persisted intermediate graph state into SQLite memory checkpoints for pause & resume.",
      "Handled graceful timeout recovery when external tool invocations stall.",
    ],
    codeSnippet: `const workflow = new StateGraph({ channels: agentChannels })
  .addNode('agent', callModel)
  .addNode('tools', toolExecutor)
  .addEdge('tools', 'agent');`,
  },
];

export default function Experiments() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [expandedId, setExpandedId] = useState<string | null>("01");

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experiments"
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
          05 // Technical Explorations
        </motion.p>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          AI Systems &amp; Modern Architecture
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
          Research &amp; Notes
        </motion.h2>
      </div>

      {/* Accordion Topics */}
      <div className="space-y-4">
        {topics.map((t) => {
          const isExpanded = expandedId === t.id;
          return (
            <div
              key={t.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] transition-all overflow-hidden"
            >
              <button
                onClick={() => toggle(t.id)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {t.id}
                  </span>
                  <div>
                    <h3 className="font-inter text-base sm:text-lg font-semibold text-[var(--text)]">
                      {t.name}
                    </h3>
                    <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">
                      {t.category}
                    </p>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center shrink-0 text-[var(--text-muted)]">
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </button>

              {isExpanded && (
                <div className="p-5 sm:p-6 pt-0 border-t border-[var(--border)] space-y-4 bg-[var(--bg-secondary)]/50">
                  <p className="font-inter text-sm text-[var(--text-secondary)] leading-relaxed pt-3">
                    {t.summary}
                  </p>

                  <div className="space-y-2">
                    <p className="font-mono text-xs font-semibold uppercase text-[var(--text)]">
                      Key Learnings &amp; Implementation Details
                    </p>
                    <ul className="space-y-1.5 font-inter text-xs sm:text-sm text-[var(--text-secondary)]">
                      {t.insights.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-[var(--accent)] font-mono">&rsaquo;</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 font-mono text-xs overflow-x-auto">
                    <pre className="text-[var(--text)] leading-relaxed">{t.codeSnippet}</pre>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
