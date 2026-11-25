"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + 6;
      });
    }, 30);

    const handleKey = () => onComplete();
    window.addEventListener("keydown", handleKey);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleKey);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[var(--bg)] text-[var(--text)] select-none px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col items-center max-w-xs w-full text-center">
        {/* Monogram */}
        <motion.div
          className="font-anton text-4xl sm:text-5xl tracking-tight text-[var(--text)] mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          FAIZ<span className="text-[var(--accent)]">.</span>
        </motion.div>

        {/* Minimalist Progress Track */}
        <div className="w-48 h-1 relative overflow-hidden bg-[var(--border)] rounded-full">
          <motion.div
            className="absolute inset-y-0 left-0 bg-[var(--accent)] rounded-full"
            style={{ width: `${percent}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        <div className="flex items-center justify-between w-48 mt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
          <span>Loading</span>
          <span>{percent}%</span>
        </div>
      </div>
    </motion.div>
  );
}
