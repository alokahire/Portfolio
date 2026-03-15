"use client";

import { motion } from "framer-motion";
import { Award, Medal, Mic, Trophy } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "PBL First Prize",
    subtitle: "AI Assistant for MMA Fighters",
    desc: "First place in Project Based Learning competition for building a real-time computer vision fight analysis system.",
    color: "#00E5B0",
    gradient: "from-[rgba(0,229,176,0.08)] to-transparent",
  },
  {
    icon: Medal,
    title: "IoT Second Prize",
    subtitle: "Precision Fertilizer Spreader",
    desc: "Second place in IoT competition for an automated precision agriculture solution for fruit farming.",
    color: "#00C2FF",
    gradient: "from-[rgba(0,194,255,0.08)] to-transparent",
  },
  {
    icon: Award,
    title: "Mathemagica Second Prize",
    subtitle: "Christ College Competition",
    desc: "Second place in the Mathemagica inter-collegiate mathematics competition at Christ College.",
    color: "#4ADE80",
    gradient: "from-[rgba(74,222,128,0.08)] to-transparent",
  },
  {
    icon: Mic,
    title: "IDE Bootcamp",
    subtitle: "Notable Pitcher",
    desc: "Recognized as a Notable Pitcher at the Innovation Design & Entrepreneurship Bootcamp for the AI MMA project pitch.",
    color: "#00E5B0",
    gradient: "from-[rgba(0,229,176,0.08)] to-transparent",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 px-6">
      <div className="absolute right-0 top-1/3 w-80 h-80 rounded-full bg-[rgba(0,229,176,0.04)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4 justify-center"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#4ADE80]" />
          <span className="text-xs text-[#4ADE80] font-medium tracking-[0.25em] uppercase">Recognition</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#4ADE80]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-14 text-[#E5E7EB]"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Awards &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ADE80] to-[#00E5B0]">
            Achievements
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              animate={{
                y: [0, -8, 0],
              }}
              style={{
                animationDelay: `${i * 0.5}s`,
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-6 rounded-2xl bg-[#0A0F14] border border-[rgba(0,229,176,0.1)] hover:border-[rgba(0,229,176,0.25)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,176,0.1)] overflow-hidden cursor-default"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${a.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                style={{
                  background: `${a.color}12`,
                  border: `1px solid ${a.color}25`,
                  boxShadow: `0 0 0px ${a.color}00`,
                }}
              >
                <a.icon size={22} style={{ color: a.color }} />
              </div>

              <h3
                className="text-base font-bold text-[#E5E7EB] mb-1"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                {a.title}
              </h3>
              <p className="text-xs font-medium mb-3" style={{ color: a.color }}>
                {a.subtitle}
              </p>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{a.desc}</p>

              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at top right, ${a.color}20, transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
