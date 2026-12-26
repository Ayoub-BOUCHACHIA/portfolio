"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic } from "@/components/SpotlightCard";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@/components/TechIcons";
import { SPRING_CRISP } from "@/components/motion/useMotionPreferences";

export function Navbar() {
  const { profile, navigation } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("#about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navigation.map((item) => item.href.replace("#", ""));
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const elements = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 64;

      if (nearBottom) {
        const lastHref = `#${elements[elements.length - 1].id}`;
        setActiveSection((prev) => (prev === lastHref ? prev : lastHref));
        return;
      }

      const triggerLine = window.innerHeight * 0.34;
      let currentId = elements[0].id;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= triggerLine) {
          currentId = el.id;
        }
      }

      const nextHref = `#${currentId}`;
      setActiveSection((prev) => (prev === nextHref ? prev : nextHref));
    };

    const onScrollOrResize = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [navigation]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <motion.div
        initial={false}
        animate={{
          scale: shouldReduceMotion ? 1 : scrolled ? 0.985 : 1,
        }}
        transition={SPRING_CRISP}
        className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between rounded-full border transition-colors duration-300 ${
          scrolled
            ? "border-white/15 bg-[#0B0F17]/85 px-3.5 py-2 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_rgba(3,7,18,0.82)]"
            : "border-white/10 bg-[#0B0F17]/72 px-4 py-2.5 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_14px_38px_rgba(3,7,18,0.6)] sm:px-5"
        }`}
      >
        <Magnetic strength={0.18}>
          <a
            href="#about"
            className="flex items-center gap-2.5 rounded-full pr-1 text-sm font-semibold tracking-tight text-white lg:pr-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A373]/35 bg-gradient-to-br from-[#22D3EE]/20 via-[#0A111F] to-[#D4A373]/20 font-mono text-xs font-bold text-[#22D3EE] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]">
              AB
            </span>
            <span className="hidden sm:inline md:hidden lg:inline">
              {profile.shortName}
            </span>
          </a>
        </Magnetic>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-[#070B12]/60 p-1 md:flex"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <Magnetic key={item.href} strength={0.16}>
                <a
                  href={item.href}
                  onClick={() => setActiveSection(item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors lg:px-3 ${
                    isActive
                      ? "text-white"
                      : "text-slate-300/80 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeNav"
                      transition={
                        shouldReduceMotion ? { duration: 0 } : SPRING_CRISP
                      }
                      className="absolute inset-0 rounded-full border border-[#22D3EE]/35 bg-gradient-to-r from-[#22D3EE]/20 via-white/[0.05] to-[#D4A373]/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </Magnetic>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Magnetic strength={0.22}>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
            >
              <GitHubLogoIcon className="h-3.5 w-3.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.22}>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
            >
              <LinkedInLogoIcon className="h-3.5 w-3.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.18}>
            <a
              href={profile.cvUrl}
              download="Ayoub_Bouchachia_CV.pdf"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#22D3EE]/40 bg-gradient-to-r from-[#22D3EE]/20 to-[#0A111F] px-3.5 font-mono text-xs font-medium text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.18),inset_0_1px_0_0_rgba(255,255,255,0.15)] transition-all hover:border-[#22D3EE]/70 hover:shadow-[0_0_26px_rgba(34,211,238,0.34)] hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>
                Resume<span className="hidden lg:inline"> / CV</span>
              </span>
            </a>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-pill-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </motion.div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-pill-menu"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={SPRING_CRISP}
            className="pointer-events-auto absolute top-16 right-4 left-4 mx-auto max-w-md rounded-3xl border border-white/10 bg-[#0B0F17]/95 p-4 backdrop-blur-xl shadow-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navigation.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]"
                        : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
              <div className="flex items-center gap-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300"
                >
                  <GitHubLogoIcon className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300"
                >
                  <LinkedInLogoIcon className="h-4 w-4" />
                </a>
              </div>
              <a
                href={profile.cvUrl}
                download="Ayoub_Bouchachia_CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/15 px-4 font-mono text-xs font-medium text-cyan-100"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume / CV</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
