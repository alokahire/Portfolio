"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Star, TrendingUp, User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import AINetworkOrb from "./AINetworkOrb";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background orb glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-radial from-[rgba(0,229,176,0.06)] to-transparent" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-radial from-[rgba(0,194,255,0.04)] to-transparent" />
      </div>

      {/* Layout: text fills ~55%, card takes ~45% — gap tightened */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 xl:gap-10 items-center">

        {/* LEFT — Text content */}
        <div className="space-y-7">

          {/* Headline — fluid size guarantees exactly 3 visual lines */}
          <motion.div {...fadeUp(0.2)}>
            <h1
              className="font-bold leading-[1.08] tracking-tight"
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                fontSize: "clamp(2.4rem, 4vw, 3.9rem)",
              }}
            >
              <span className="block whitespace-nowrap text-[#E5E7EB]">
                AI Engineer
              </span>
              <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-[#00E5B0] to-[#00C2FF] drop-shadow-[0_0_20px_rgba(0,229,176,0.4)]">
                building intelligent
              </span>
              <span className="block whitespace-nowrap text-[#E5E7EB]">
                systems &amp; solutions.
              </span>
            </h1>
          </motion.div>

          {/* Description — no max-w cap so it fills the column cleanly */}
          <motion.p
            {...fadeUp(0.35)}
            className="text-[#94A3B8] text-base md:text-lg leading-relaxed"
          >
            Artificial Intelligence &amp; Data Science Engineer with{" "}
            <span className="text-[#00E5B0] font-medium whitespace-nowrap">department rank 1</span>{" "}
            and hands-on experience building{" "}
            <span className="text-[#E5E7EB]">machine learning models, AI agents</span>{" "}
            and scalable software systems.
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-4">
            <motion.button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00E5B0] to-[#00C2FF] text-black font-semibold text-sm shadow-[0_0_20px_rgba(0,229,176,0.35)] hover:shadow-[0_0_32px_rgba(0,229,176,0.55)] transition-all duration-300"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-[rgba(0,229,176,0.25)] text-[#E5E7EB] text-sm font-medium bg-[rgba(0,229,176,0.04)] hover:bg-[rgba(0,229,176,0.09)] hover:border-[rgba(0,229,176,0.4)] hover:text-[#00E5B0] transition-all duration-300"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail size={15} />
              Contact Me
            </motion.button>
          </motion.div>

          {/* Achievement badges */}
          <motion.div {...fadeUp(0.55)} className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgba(74,222,128,0.07)] border border-[rgba(74,222,128,0.2)] text-[#4ADE80] text-sm font-medium">
              <Star size={13} fill="currentColor" />
              Department Rank 1
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgba(0,194,255,0.07)] border border-[rgba(0,194,255,0.2)] text-[#00C2FF] text-sm font-medium">
              <TrendingUp size={13} />
              9.86 SGPA
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Glowing photo card */}
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="relative flex items-center justify-center lg:justify-end"
        >
          {/* AI Network orb behind card */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-[440px] h-[440px]">
              <AINetworkOrb />
            </div>
          </div>

          {/* Floating glow card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            {/* Outer glow border */}
            <div
              className="absolute -inset-[1px] rounded-2xl"
              style={{
                background: "linear-gradient(135deg, #00E5B0, #00C2FF, #00E5B0)",
                backgroundSize: "200% 200%",
                animation: "borderFlow 3s linear infinite",
                borderRadius: "1rem",
              }}
            />

            {/* Card inner */}
            <div className="relative bg-[#0A0F14] rounded-2xl p-5 shadow-[0_0_50px_rgba(0,229,176,0.2)] w-72">
              {/* Top status bar */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#00E5B0] shadow-[0_0_6px_#00E5B0]" />
                  <span className="text-xs text-[#94A3B8] font-medium tracking-wide">AI ENGINEER</span>
                </div>
                <div className="text-xs text-[#00E5B0] font-mono">v2.0</div>
              </div>

              {/* Photo or fallback */}
              <div className="relative rounded-xl overflow-hidden mb-4" style={{ height: "260px" }}>
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0A0F14] via-transparent to-transparent" />
                <div
                  className="absolute inset-0 z-10"
                  style={{
                    background: "linear-gradient(135deg, rgba(0,229,176,0.08) 0%, transparent 50%, rgba(0,194,255,0.08) 100%)",
                  }}
                />
                <div
                  className="absolute inset-0 z-20 pointer-events-none"
                  style={{
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,229,176,0.015) 2px, rgba(0,229,176,0.015) 4px)",
                  }}
                />
                {imgError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#05070A]">
                    <User size={48} className="text-[#00E5B0] mb-2 opacity-30" />
                    <p className="text-[10px] text-[#94A3B8] text-center px-4">
                      Add your photo to<br />
                      <code className="text-[#00E5B0]">public/profile.jpg</code>
                    </p>
                  </div>
                ) : (
                  <Image
                    src="/profile.jpg"
                    alt="Alokraj Ahire"
                    fill
                    className="object-cover object-top"
                    priority
                    onError={() => setImgError(true)}
                  />
                )}
              </div>

              {/* Name & title */}
              <div className="text-center">
                <p
                  className="text-lg font-bold text-[#E5E7EB]"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  Alokraj Ahire
                </p>
                <p className="text-xs text-[#00E5B0] mt-0.5 font-medium tracking-widest uppercase">
                  AI &amp; Machine Learning Engineer
                </p>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[rgba(0,229,176,0.1)]">
                {[
                  { label: "Projects", value: "5+" },
                  { label: "SGPA", value: "9.86" },
                  { label: "Awards", value: "5+" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-sm font-bold text-[#00E5B0]">{s.value}</div>
                    <div className="text-[10px] text-[#94A3B8] mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Decorative glowing lines */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-20 h-px bg-gradient-to-r from-transparent to-[#00E5B0] opacity-40 hidden xl:block" />
          <div className="absolute top-1/3 -left-4 w-12 h-px bg-gradient-to-r from-[#00C2FF] to-transparent opacity-40 hidden xl:block" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-[#94A3B8] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#00E5B0] to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
