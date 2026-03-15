"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "AI/ML Intern",
    company: "DRDO / DIAT",
    location: "Pune, India",
    period: "2026",
    type: "Research",
    description:
      "Worked on machine learning models predicting carbon foam compressibility for the Defence Research & Development Organisation. Developed and tested regression models using material parameters.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Pandas"],
    color: "#00E5B0",
  },
  {
    role: "AI Agent Developer",
    company: "Threatactix",
    location: "Remote",
    period: "2025",
    type: "Cybersecurity AI",
    description:
      "Developed intelligent AI agents that continuously monitor dark web intelligence data, classify threat reports, and alert security teams to emerging cyber threats.",
    tech: ["Python", "NLP", "LangChain", "FastAPI"],
    color: "#00C2FF",
  },
  {
    role: "Backend Developer Intern",
    company: "Softrine",
    location: "Remote",
    period: "2025",
    type: "Software Engineering",
    description:
      "Built scalable backend APIs using Node.js for client-facing applications, improving API response performance and implementing robust data processing pipelines.",
    tech: ["Node.js", "Express", "MongoDB", "REST APIs"],
    color: "#4ADE80",
  },
];

function ExperienceItem({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex gap-6 group"
    >
      {/* Timeline node */}
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={inView ? { boxShadow: [`0 0 0px ${exp.color}00`, `0 0 20px ${exp.color}80`, `0 0 8px ${exp.color}40`] } : {}}
          transition={{ duration: 1.5, delay: index * 0.15 + 0.3, repeat: Infinity, repeatType: "reverse" }}
          className="w-4 h-4 rounded-full border-2 z-10 mt-1.5"
          style={{
            background: exp.color,
            borderColor: exp.color,
            boxShadow: `0 0 12px ${exp.color}60`,
          }}
        />
        {index < experiences.length - 1 && (
          <motion.div
            initial={{ height: 0 }}
            animate={inView ? { height: "100%" } : {}}
            transition={{ duration: 0.8, delay: index * 0.15 + 0.4 }}
            className="flex-1 w-px mt-1"
            style={{ background: `linear-gradient(to bottom, ${exp.color}50, transparent)` }}
          />
        )}
      </div>

      {/* Content */}
      <div
        className="flex-1 mb-14 p-6 rounded-2xl bg-[#0A0F14] border border-[rgba(0,229,176,0.08)] group-hover:border-[rgba(0,229,176,0.2)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(0,229,176,0.07)]"
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h3
              className="text-lg font-bold text-[#E5E7EB]"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              {exp.role}
            </h3>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="flex items-center gap-1.5 text-sm font-medium" style={{ color: exp.color }}>
                <Briefcase size={13} />
                {exp.company}
              </span>
              <span className="flex items-center gap-1 text-xs text-[#94A3B8]">
                <MapPin size={11} />
                {exp.location}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <Calendar size={11} />
              {exp.period}
            </div>
            <span
              className="px-2.5 py-1 rounded-full text-xs font-medium"
              style={{ color: exp.color, background: `${exp.color}12`, border: `1px solid ${exp.color}25` }}
            >
              {exp.type}
            </span>
          </div>
        </div>

        <p className="text-[#94A3B8] text-sm leading-relaxed mb-4">{exp.description}</p>

        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#94A3B8] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      {/* Background glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[rgba(0,194,255,0.04)] blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4 justify-center"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00C2FF]" />
          <span className="text-xs text-[#00C2FF] font-medium tracking-[0.25em] uppercase">Career Path</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00C2FF]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-[#E5E7EB]"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Work{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C2FF] to-[#00E5B0]">
            Experience
          </span>
        </motion.h2>

        <div>
          {experiences.map((exp, i) => (
            <ExperienceItem key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
