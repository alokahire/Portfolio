"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-[rgba(0,229,176,0.05)] blur-3xl" />
      </div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[rgba(0,194,255,0.04)] blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-6 justify-center"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00E5B0]" />
          <span className="text-xs text-[#00E5B0] font-medium tracking-[0.25em] uppercase">Get In Touch</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00E5B0]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#E5E7EB] leading-tight mb-6"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Let&apos;s build{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5B0] to-[#00C2FF] drop-shadow-[0_0_20px_rgba(0,229,176,0.3)]">
            intelligent
          </span>
          <br />
          systems together.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#94A3B8] text-base md:text-lg mb-12 max-w-lg mx-auto leading-relaxed"
        >
          Open to internships, full-time roles, and collaborative AI research projects.
          Let&apos;s create something extraordinary.
        </motion.p>

        {/* Primary CTA */}
        <motion.a
          href="https://wa.me/918767481577?text=Hello%20Alokraj%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00E5B0] to-[#00C2FF] text-black font-bold text-base shadow-[0_0_30px_rgba(0,229,176,0.4)] hover:shadow-[0_0_50px_rgba(0,229,176,0.6)] transition-all duration-300 mb-12 group"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <MessageSquare size={18} />
          Say Hello
          <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </motion.a>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {[
            {
              icon: Mail,
              label: "alokrajahire@gmail.com",
              href: "mailto:alokrajahire@gmail.com",
              color: "#00E5B0",
            },
            {
              icon: Github,
              label: "github.com/alokahire",
              href: "https://github.com/alokahire",
              color: "#94A3B8",
            },
            {
              icon: Linkedin,
              label: "linkedin.com/in/alokrajahire",
              href: "https://www.linkedin.com/in/alokraj-ahire-0b626a2ba/",
              color: "#00C2FF",
            },
          ].map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0A0F14] border border-[rgba(0,229,176,0.1)] hover:border-[rgba(0,229,176,0.3)] transition-all duration-300 group"
              whileHover={{ scale: 1.03, y: -2 }}
            >
              <link.icon size={16} style={{ color: link.color }} />
              <span className="text-sm text-[#94A3B8] group-hover:text-[#E5E7EB] transition-colors">
                {link.label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Bottom signature */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-20 text-center text-xs text-[#94A3B8]/60"
      >
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,229,176,0.15)] to-transparent mb-8" />
        Designed &amp; built by{" "}
        <span className="text-[#00E5B0]">Alokraj Ahire</span> — AI Engineer
      </motion.div>
    </section>
  );
}
