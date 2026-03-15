"use client";

import { motion } from "framer-motion";

const techs = [
  { name: "Python", icon: "🐍", color: "#00E5B0", level: 95 },
  { name: "C++", icon: "⚡", color: "#00C2FF", level: 80 },
  { name: "JavaScript", icon: "🟨", color: "#4ADE80", level: 82 },
  { name: "SQL", icon: "🗄️", color: "#00E5B0", level: 78 },
  { name: "Scikit-learn", icon: "🤖", color: "#00C2FF", level: 90 },
  { name: "OpenCV", icon: "👁️", color: "#4ADE80", level: 85 },
  { name: "Node.js", icon: "🟢", color: "#00E5B0", level: 75 },
  { name: "Git", icon: "🔀", color: "#00C2FF", level: 88 },
  { name: "TensorFlow", icon: "🧠", color: "#4ADE80", level: 80 },
  { name: "FastAPI", icon: "🚀", color: "#00E5B0", level: 78 },
  { name: "Pandas", icon: "🐼", color: "#00C2FF", level: 92 },
  { name: "LangChain", icon: "🔗", color: "#4ADE80", level: 75 },
  { name: "HTML", icon: "🌐", color: "#00E5B0", level: 85 },
  { name: "CSS", icon: "🎨", color: "#00C2FF", level: 82 },
  { name: "Postman", icon: "📮", color: "#4ADE80", level: 80 },
];

export default function TechStack() {
  return (
    <section id="techstack" className="relative py-28 px-6">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[rgba(0,194,255,0.03)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4 justify-center"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00C2FF]" />
          <span className="text-xs text-[#00C2FF] font-medium tracking-[0.25em] uppercase">Technical Arsenal</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00C2FF]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-14 text-[#E5E7EB]"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Tech{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C2FF] to-[#00E5B0]">
            Stack
          </span>
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="group relative flex flex-col items-center gap-3 p-5 rounded-2xl bg-[#0A0F14] border border-[rgba(0,229,176,0.08)] hover:border-[rgba(0,229,176,0.25)] transition-all duration-300 cursor-default overflow-hidden"
              style={{
                boxShadow: "0 0 0px rgba(0,229,176,0)",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at center, ${tech.color}08 0%, transparent 70%)`,
                }}
              />

              <span className="text-2xl">{tech.icon}</span>
              <span
                className="text-xs font-semibold text-[#94A3B8] group-hover:text-[#E5E7EB] transition-colors text-center leading-snug"
              >
                {tech.name}
              </span>

              {/* Skill bar */}
              <div className="w-full h-[2px] bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.05 + 0.2 }}
                  className="h-full rounded-full"
                  style={{ background: tech.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
