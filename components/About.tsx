"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, CodeXml, Database, Trophy } from "lucide-react";

const stats = [
  { icon: CodeXml, label: "Projects Built", value: "5+", color: "#00E5B0" },
  { icon: Brain, label: "Internships", value: "3", color: "#00C2FF" },
  { icon: Database, label: "SGPA", value: "9.86", color: "#4ADE80" },
  { icon: Trophy, label: "Awards", value: "5+", color: "#00E5B0" },
];

function StatCard({ icon: Icon, label, value, color, index }: typeof stats[0] & { index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="group relative p-5 rounded-2xl bg-[#0A0F14] border border-[rgba(0,229,176,0.1)] hover:border-[rgba(0,229,176,0.3)] cursor-default transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,176,0.1)]"
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-all duration-300"
        style={{
          background: `rgba(${color === "#00E5B0" ? "0,229,176" : color === "#00C2FF" ? "0,194,255" : "74,222,128"},0.1)`,
        }}
      >
        <Icon size={20} style={{ color }} />
      </div>
      <div className="text-3xl font-bold mb-1" style={{ fontFamily: "Space Grotesk, sans-serif", color }}>
        {value}
      </div>
      <div className="text-sm text-[#94A3B8]">{label}</div>
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, rgba(${color === "#00E5B0" ? "0,229,176" : color === "#00C2FF" ? "0,194,255" : "74,222,128"},0.06) 0%, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-14 justify-center"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00E5B0]" />
          <span className="text-xs text-[#00E5B0] font-medium tracking-[0.25em] uppercase">About Me</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00E5B0]" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — story */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6"
          >
            <h2
              className="text-4xl md:text-5xl font-bold text-[#E5E7EB] leading-tight"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Turning data into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5B0] to-[#00C2FF]">
                intelligent systems
              </span>
            </h2>

            <p className="text-[#94A3B8] leading-relaxed text-base">
              I am an{" "}
              <span className="text-[#E5E7EB] font-medium">Artificial Intelligence and Data Science</span>{" "}
              engineer passionate about building intelligent systems that solve real-world problems.
            </p>
            <p className="text-[#94A3B8] leading-relaxed text-base">
              My experience spans{" "}
              <span className="text-[#00E5B0] font-medium">machine learning</span>,{" "}
              <span className="text-[#00C2FF] font-medium">predictive modeling</span>,{" "}
              <span className="text-[#4ADE80] font-medium">computer vision</span> and backend system development —
              from DRDO research labs to cybersecurity AI agents.
            </p>
            <p className="text-[#94A3B8] leading-relaxed text-base">
              Achieving Department Rank 1 with a 9.86 SGPA, I combine strong academic foundations
              with hands-on engineering across multiple domains.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {["Machine Learning", "Computer Vision", "AI Agents", "Backend Dev"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#00E5B0] bg-[rgba(0,229,176,0.07)] border border-[rgba(0,229,176,0.15)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — stat cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <StatCard key={s.label} {...s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
