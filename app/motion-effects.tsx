"use client";

import { useEffect, useState } from "react";


type Theme = "dark" | "light";

function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("theme");
    const prefersLight =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    const initial: Theme =
      saved === "light" || saved === "dark" ? saved : prefersLight ? "light" : "dark";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function handleToggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    window.localStorage.setItem("theme", next);
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={!isDark}
      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[#3b82f6]/60 hover:text-[#3b82f6]"
    >
      <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}

/** Global behaviours: scroll reveal, progress bar, active nav, parallax, cursor glow, card tilt, magnetic buttons. */
export function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Scroll reveal
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    // Scroll progress, parallax var, active nav link
    const bar = document.getElementById("scroll-progress");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
    const sections = links
      .map((l) => document.querySelector(l.getAttribute("href") || ""))
      .filter(Boolean) as Element[];
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        if (!reduce) root.style.setProperty("--scroll", String(Math.min(window.scrollY, 800)));
        let current = "";
        sections.forEach((s) => {
          if (s.getBoundingClientRect().top < window.innerHeight * 0.4) current = `#${s.id}`;
        });
        links.forEach((l) => l.toggleAttribute("data-active", l.getAttribute("href") === current));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Pointer effects (desktop only)
    let activeCard: HTMLElement | null = null;
    let activeMag: HTMLElement | null = null;
    const resetCard = (c: HTMLElement | null) => {
      c?.style.setProperty("--rx", "0deg");
      c?.style.setProperty("--ry", "0deg");
    };
    const resetMag = (m: HTMLElement | null) => {
      m?.style.setProperty("--tx", "0px");
      m?.style.setProperty("--ty", "0px");
    };
    const onMove = (e: PointerEvent) => {
      root.style.setProperty("--cx", `${e.clientX}px`);
      root.style.setProperty("--cy", `${e.clientY}px`);

      const target = e.target as HTMLElement;
      const card = target.closest<HTMLElement>("[data-tilt]");
      if (card !== activeCard) { resetCard(activeCard); activeCard = card; }
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
        card.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
      }

      const mag = target.closest<HTMLElement>("[data-magnetic]");
      if (mag !== activeMag) { resetMag(activeMag); activeMag = mag; }
      if (mag) {
        const r = mag.getBoundingClientRect();
        mag.style.setProperty("--tx", `${(e.clientX - (r.left + r.width / 2)) * 0.22}px`);
        mag.style.setProperty("--ty", `${(e.clientY - (r.top + r.height / 2)) * 0.3}px`);
      }
    };
    const onLeave = () => { resetCard(activeCard); resetMag(activeMag); activeCard = activeMag = null; };
    if (fine && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}

/** Typewriter that cycles through roles. */
export function TypedRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = roles[index];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(roles[0]);
      return;
    }
    let delay = deleting ? 28 : 55;
    if (!deleting && text === full) delay = 1500;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles]);

  return (
    <span aria-label={roles.join(", ")}>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
