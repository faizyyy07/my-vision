"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Compass, ArrowUpRight } from "lucide-react";

const links = [
  { name: "About", id: "about" },
  { name: "Projects", id: "work" },
  { name: "Toolkit", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenOffDuty: () => void;
}

export default function Navbar({ theme, onToggleTheme, onOpenOffDuty }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 md:px-12 py-4 transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Brand Logo */}
        <a
          href="#"
          onClick={scrollToTop}
          className="group flex items-center gap-2 font-anton text-2xl sm:text-3xl tracking-tight text-[var(--text)] transition-transform active:scale-95"
        >
          <span>FAIZ<span className="text-[var(--accent)]">.</span></span>
        </a>

        {/* Desktop Navigation Links & Controls */}
        <div className="hidden md:flex items-center gap-7">
          <div className="flex items-center gap-6">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className="font-inter text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors underline-hover py-1"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-[var(--border)]" />

          {/* Life Outside Terminal / Interests Modal Trigger */}
          <button
            onClick={onOpenOffDuty}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-medium border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all shadow-sm"
            title="Beyond the code: Sports, volunteering & life"
          >
            <Compass size={13} className="text-[var(--accent)]" />
            <span>Beyond Code</span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <Sun size={15} className="text-amber-400" />
            ) : (
              <Moon size={15} className="text-[var(--accent)]" />
            )}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          {/* Mobile Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]"
            aria-label="Toggle dark/light mode"
          >
            {theme === "dark" ? (
              <Sun size={16} className="text-amber-400" />
            ) : (
              <Moon size={16} className="text-[var(--accent)]" />
            )}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            className="p-2 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] active:scale-95 transition-transform"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg)] px-6 pt-24 pb-10 select-none md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-5 mt-4">
              <span className="font-mono text-xs tracking-widest uppercase text-[var(--text-muted)]">
                Navigation
              </span>

              {links.map((link, i) => (
                <motion.button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className="text-left font-anton text-3xl sm:text-4xl text-[var(--text)] hover:text-[var(--accent)] transition-colors tracking-tight flex items-center justify-between"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={18} className="text-[var(--text-muted)] opacity-60" />
                </motion.button>
              ))}

              <div className="h-px w-full bg-[var(--border)] my-2" />

              <motion.button
                onClick={() => {
                  setOpen(false);
                  onOpenOffDuty();
                }}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] font-inter text-sm font-semibold shadow-sm hover:border-[var(--accent)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Compass size={16} className="text-[var(--accent)]" />
                <span>Explore Beyond Code (Sports &amp; Life)</span>
              </motion.button>
            </div>

            <div className="pt-6 border-t border-[var(--border)] text-center font-mono text-xs text-[var(--text-muted)]">
              <p>MOHAMMED FAIZ &bull; PORTFOLIO</p>
              <p className="text-[10px] opacity-70 mt-1">Computer Science &bull; Engineering Meets Design</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
