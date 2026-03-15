"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useRef, MouseEvent } from "react";

const projects = [
  {
    title: "Carbon Foam Compressibility Predictor",
    description: "ML model predicting compressive strength from material parameters, developed during DRDO internship.",
    tech: ["Python", "Scikit-learn", "Pandas", "XGBoost"],
    color: "#00E5B0",
    icon: "🧪",
    github: "https://github.com/alokahire/carbon-foam-ml-predictor",
  },
  {
    title: "AI Assistant for MMA Fighters",
    description: "Computer vision system analyzing opponent movement patterns in real-time using OpenCV and MediaPipe.",
    tech: ["Python", "OpenCV", "MediaPipe", "TensorFlow"],
    color: "#00C2FF",
    icon: "🥊",
    github: "https://github.com/alokahire",
  },
  {
    title: "Threat Intelligence Sector Classifier",
    description: "ML pipeline classifying cyber threat intelligence reports into industry sectors with high accuracy.",
    tech: ["Python", "NLP", "Scikit-learn", "FastAPI"],
    color: "#4ADE80",
    icon: "🛡️",
    github: "https://github.com/alokahire/threat-intel-sector-classifier",
  },
  {
    title: "Precision Fertilizer Spreader",
    description: "IoT-based fertilizer distribution system for fruit farming with automated dosing control.",
    tech: ["IoT", "Arduino", "Python", "Sensors"],
    color: "#00E5B0",
    icon: "🌱",
    github: "https://github.com/alokahire",
  },
  {
    title: "Industrial Client Website",
    description: "Full-stack web solution for an industrial company with modern design and robust backend.",
    tech: ["Node.js", "React", "MongoDB", "Express"],
    color: "#00C2FF",
    icon: "🏭",
    github: "https://github.com/alokahire/harshit-industrial-solutions",
  },
];

function ProjectCard({ p, index }: { p: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group relative p-5 rounded-2xl bg-[#0A0F14] border border-[rgba(0,229,176,0.1)] hover:border-[rgba(0,229,176,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,176,0.12)] cursor-default overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 20% 20%, ${p.color}0A 0%, transparent 60%)`,
        }}
      />

      {/* Animated top border */}
      <div
        className="absolute top-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
            style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}
          >
            {p.icon}
          </div>
          <h3
            className="text-sm font-semibold text-[#E5E7EB] leading-snug group-hover:text-white transition-colors"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {p.title}
          </h3>
        </div>
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-[#94A3B8] hover:text-[#00E5B0] transition-colors ml-2"
          onClick={(e) => e.stopPropagation()}
        >
          <Github size={15} />
        </a>
      </div>

      {/* Description */}
      <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">{p.description}</p>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5">
        {p.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-1 rounded-md text-[10px] font-medium"
            style={{
              color: p.color,
              background: `${p.color}10`,
              border: `1px solid ${p.color}25`,
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Hover corner accent */}
      <div
        className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ color: p.color }}
      >
        <ExternalLink size={13} />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4 justify-center"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00E5B0]" />
          <span className="text-xs text-[#00E5B0] font-medium tracking-[0.25em] uppercase">Featured Work</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00E5B0]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#E5E7EB]"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Projects &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5B0] to-[#00C2FF]">
            Research
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-[#94A3B8] mb-14 max-w-xl mx-auto text-sm"
        >
          Real-world AI systems built from research to deployment
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
