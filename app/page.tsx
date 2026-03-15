"use client";

import dynamic from "next/dynamic";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";

// Lazy load heavy components
const AIBrain = dynamic(() => import("@/components/AIBrain"), { ssr: false });
const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#05070A] text-[#E5E7EB] overflow-x-hidden">
      {/* Global animated background */}
      <Background />

      {/* Command Palette (Ctrl+K) */}
      <CommandPalette />

      {/* Floating Navbar */}
      <Navbar />

      {/* HERO */}
      <Hero />

      {/* ABOUT */}
      <About />

      {/* PROJECTS */}
      <Projects />

      {/* EXPERIENCE */}
      <Experience />

      {/* ACHIEVEMENTS */}
      <Achievements />

      {/* TECH STACK */}
      <TechStack />

      {/* AI BRAIN — last visual statement before contact */}
      <AIBrain />

      {/* CONTACT */}
      <Contact />
    </main>
  );
}
