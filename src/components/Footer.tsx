"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Magnetic, SpotlightCard } from "@/components/SpotlightCard";
import { GitHubLogoIcon, LinkedInLogoIcon } from "@/components/TechIcons";

export function Footer() {
  const { profile, navigation } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-28 pt-20 pb-14 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 230, damping: 26 }}
        >
          <SpotlightCard
            spotlightColor="rgba(34, 211, 238, 0.14)"
            className="p-6 sm:p-10 lg:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#22D3EE]/12 to-[#D4A373]/10 blur-3xl"
            />

            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{profile.availability}</span>
                </span>

                <h2
                  id="contact-heading"
                  className="mt-5 text-3xl font-bold tracking-tighter text-white sm:text-4xl"
                >
                  Ready to scale your Data, ETL &amp; BI Infrastructure.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
                  Looking for a Data &amp; Platform Engineer experienced in
                  Apache Superset, custom React/TypeScript visualization
                  plugins, NiFi/Airflow/dbt pipelines, and containerized cloud
                  operations? Let&apos;s connect directly.
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4A373]/25 bg-[#D4A373]/[0.07] px-3 py-1 font-mono text-xs text-slate-200">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#D4A373]"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </div>
              </div>

              {/* Right Column: Morphing Copy Email + Magnetic Social Controls */}
              <div className="space-y-3.5 lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-[#070B12]/85 p-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
                  <p className="font-mono text-[10px] tracking-wider text-[#D4A373] uppercase">
                    Direct Endpoint
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="font-mono text-xs font-medium text-white sm:text-sm">
                      {profile.email}
                    </span>

                    <Magnetic strength={0.2}>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={`inline-flex h-9 min-w-[126px] items-center justify-center gap-1.5 rounded-full border px-3.5 font-mono text-xs font-medium transition-colors ${
                          copied
                            ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                            : "border-white/15 bg-[#0A111F] text-slate-200 hover:border-[#22D3EE]/50 hover:text-white"
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copied ? (
                            <motion.span
                              key="copied"
                              initial={{ opacity: 0, scale: 0.7, y: 4 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.7, y: -4 }}
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 24,
                              }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Check
                                className="h-3.5 w-3.5 text-emerald-300"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0, scale: 0.7, y: 4 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.7, y: -4 }}
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 24,
                              }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Email</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </Magnetic>
                  </div>
                  <span className="sr-only" aria-live="polite">
                    {copied ? "Email copied to clipboard" : ""}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Magnetic strength={0.16} className="w-full">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22D3EE] px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.42)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.16} className="w-full">
                    <a
                      href={profile.cvUrl}
                      download="Ayoub_Bouchachia_CV.pdf"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-[#070B12]/80 px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download CV</span>
                    </a>
                  </Magnetic>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Magnetic strength={0.22} className="w-full">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-full border border-white/10 bg-[#070B12]/85 px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GitHubLogoIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-slate-400"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>

                  <Magnetic strength={0.22} className="w-full">
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-full border border-white/10 bg-[#070B12]/85 px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#22D3EE]/40 hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinkedInLogoIcon className="h-4 w-4" />
                        <span>LinkedIn</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-slate-400"
                        aria-hidden="true"
                      />
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Bottom Signature Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} {profile.fullName}. Engineered in
            Paris.
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#22D3EE]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="font-mono text-slate-400">
            Next.js &middot; TypeScript &middot; Tailwind &middot; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
