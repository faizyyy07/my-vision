"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoAmI from "@/components/WhoAmI";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Experiments from "@/components/Experiments";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import OffDutyDrawer from "@/components/OffDutyDrawer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [isOffDutyOpen, setIsOffDutyOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  // Theme setup: initialize from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("faiz_theme") as "dark" | "light" | null;
    const initialTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initialTheme);
    if (initialTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("faiz_theme", next);
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  }, []);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  const openOffDuty = useCallback(() => {
    setIsOffDutyOpen(true);
  }, []);

  const closeOffDuty = useCallback(() => {
    setIsOffDutyOpen(false);
  }, []);

  /* ── Desktop-only Smooth Magnetic Cursor Follower ── */
  useEffect(() => {
    // Only run on devices with a mouse/fine pointer
    if (typeof window === "undefined" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let fx = -100, fy = -100;
    let lx = -100, ly = -100;
    let isVisible = false;

    const move = (e: MouseEvent) => {
      fx = e.clientX;
      fy = e.clientY;
      if (!isVisible) {
        isVisible = true;
        cursor.style.opacity = "1";
        follower.style.opacity = "0.5";
      }
      cursor.style.left = `${fx}px`;
      cursor.style.top = `${fy}px`;
    };

    let animationFrameId: number;
    const animate = () => {
      lx += (fx - lx) * 0.18;
      ly += (fy - ly) * 0.18;
      follower.style.left = `${lx}px`;
      follower.style.top = `${ly}px`;
      animationFrameId = requestAnimationFrame(animate);
    };
    animationFrameId = requestAnimationFrame(animate);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, [data-cursor], .project-card")) {
        document.body.classList.add("cursor-hover");
      } else {
        document.body.classList.remove("cursor-hover");
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      cursor.style.opacity = "0";
      follower.style.opacity = "0";
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      document.body.classList.remove("cursor-hover");
    };
  }, [loaded]);

  return (
    <>
      {/* Sleek initial load transition */}
      {!loaded && <Loader onComplete={handleLoaded} />}

      {/* Desktop subtle cursor elements (hidden on touch/mobile via CSS) */}
      <div ref={cursorRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={followerRef} className="cursor-follower-ring" aria-hidden="true" />

      {/* Main Portfolio Layout */}
      <div className="relative min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenOffDuty={openOffDuty}
        />

        <main className="flex-1 w-full overflow-x-hidden">
          <Hero />
          <WhoAmI />
          <Work />
          <Skills />
          <Experience />
          <Experiments />
          <Contact />
        </main>

        <Footer />

        {/* Life Outside Terminal / Interests Drawer */}
        <OffDutyDrawer isOpen={isOffDutyOpen} onClose={closeOffDuty} />
      </div>
    </>
  );
}
