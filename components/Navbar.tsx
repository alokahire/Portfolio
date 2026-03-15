"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X } from "lucide-react";

const navLinks = [
  { label: "About",        href: "#about" },
  { label: "Projects",     href: "#projects" },
  { label: "Experience",   href: "#experience" },
  { label: "Achievements", href: "#achievements" },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [visible,     setVisible]     = useState(true);   // hide/show on scroll
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [active,      setActive]      = useState("");
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      // at the very top → always show
      if (y <= 10) {
        setVisible(true);
        setScrolled(false);
        lastY.current = y;
        return;
      }

      setScrolled(true);

      // scrolling DOWN → hide
      if (y > lastY.current + 6) {
        setVisible(false);
        setMobileOpen(false);
      }
      // scrolling UP → show
      else if (y < lastY.current - 6) {
        setVisible(true);
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setActive(href);
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        /* initial entrance */
        initial={{ y: -80, opacity: 0 }}
        /* scroll-based show / hide */
        animate={{ y: visible ? 0 : -110, opacity: visible ? 1 : 0 }}
        transition={{ duration: visible ? 0.35 : 0.28, ease: "easeInOut" }}
        className="fixed top-4 left-0 right-0 mx-auto z-50 w-[95%] max-w-4xl"
      >
        {/* ── pill container ── */}
        <div
          className={`relative flex items-center px-5 py-3 rounded-2xl transition-colors duration-500 ${
            scrolled
              ? "bg-[rgba(10,15,20,0.88)] backdrop-blur-xl border border-[rgba(0,229,176,0.18)] shadow-[0_0_30px_rgba(0,229,176,0.1)]"
              : "bg-[rgba(10,15,20,0.62)] backdrop-blur-md border border-[rgba(0,229,176,0.09)]"
          }`}
        >
          {/* ── TRUE CENTER: links absolutely centered in the pill ── */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <motion.button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  active === link.href
                    ? "text-[#00E5B0]"
                    : "text-[#94A3B8] hover:text-[#E5E7EB]"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-[rgba(0,229,176,0.08)] border border-[rgba(0,229,176,0.2)]"
                  />
                )}
                <span className="relative">{link.label}</span>
              </motion.button>
            ))}
          </div>

          {/* ── right side: icons + contact (pushes to far-right via ml-auto) ── */}
          <div className="ml-auto flex items-center gap-2">
            <a
              href="https://github.com/alokahire"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:text-[#00E5B0] hover:bg-[rgba(0,229,176,0.08)] transition-all duration-200"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/alokraj-ahire-0b626a2ba/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:text-[#00C2FF] hover:bg-[rgba(0,194,255,0.08)] transition-all duration-200"
            >
              <Linkedin size={17} />
            </a>
            <motion.button
              onClick={() => handleNav("#contact")}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-black bg-gradient-to-r from-[#00E5B0] to-[#00C2FF] shadow-[0_0_16px_rgba(0,229,176,0.35)] hover:shadow-[0_0_24px_rgba(0,229,176,0.5)] transition-all duration-200"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Contact
            </motion.button>

            {/* mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-[#94A3B8] hover:text-[#00E5B0] transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 rounded-2xl bg-[rgba(10,15,20,0.95)] backdrop-blur-xl border border-[rgba(0,229,176,0.15)] overflow-hidden"
            >
              <div className="p-4 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNav(link.href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm text-[#94A3B8] hover:text-[#00E5B0] hover:bg-[rgba(0,229,176,0.08)] transition-all"
                  >
                    {link.label}
                  </button>
                ))}
                <div className="flex items-center gap-3 px-4 pt-3 border-t border-[rgba(0,229,176,0.08)]">
                  <a href="https://github.com/alokrajahire" target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#00E5B0]">
                    <Github size={18} />
                  </a>
                  <a href="https://linkedin.com/in/alokrajahire" target="_blank" rel="noopener noreferrer" className="text-[#94A3B8] hover:text-[#00C2FF]">
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* keyboard shortcut hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-[rgba(10,15,20,0.8)] border border-[rgba(0,229,176,0.1)] text-xs text-[#94A3B8]"
      >
        <kbd className="px-1.5 py-0.5 rounded bg-[rgba(0,229,176,0.1)] text-[#00E5B0] font-mono text-xs">⌘</kbd>
        <kbd className="px-1.5 py-0.5 rounded bg-[rgba(0,229,176,0.1)] text-[#00E5B0] font-mono text-xs">K</kbd>
        <span>Command</span>
      </motion.div>
    </>
  );
}
