"use client";

import { useEffect, useState, useCallback } from "react";
import { Command } from "cmdk";
import { Github, Linkedin, FolderKanban, Briefcase, Mail, Star, X } from "lucide-react";

const commands = [
  {
    group: "Navigate",
    items: [
      { id: "projects", label: "Go to Projects", icon: FolderKanban, color: "#00E5B0", action: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "experience", label: "Go to Experience", icon: Briefcase, color: "#00C2FF", action: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "achievements", label: "Go to Achievements", icon: Star, color: "#4ADE80", action: () => document.getElementById("achievements")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "contact", label: "Contact Me", icon: Mail, color: "#00E5B0", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    ],
  },
  {
    group: "Social",
    items: [
      { id: "github", label: "Open GitHub", icon: Github, color: "#94A3B8", action: () => window.open("https://github.com/alokahire", "_blank") },
      { id: "linkedin", label: "Open LinkedIn", icon: Linkedin, color: "#00C2FF", action: () => window.open("https://www.linkedin.com/in/alokraj-ahire-0b626a2ba/", "_blank") },
    ],
  },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  const toggle = useCallback((e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      setOpen((v) => !v);
    }
    if (e.key === "Escape") setOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", toggle);
    return () => window.removeEventListener("keydown", toggle);
  }, [toggle]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]"
      onClick={() => setOpen(false)}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[rgba(5,7,10,0.85)] backdrop-blur-sm" />

      {/* Dialog */}
      <div
        className="relative w-full max-w-[560px] mx-4 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <Command
          className="rounded-2xl bg-[#0A0F14] border border-[rgba(0,229,176,0.2)] shadow-[0_0_50px_rgba(0,229,176,0.15),0_0_100px_rgba(0,194,255,0.08)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center px-4 py-3 border-b border-[rgba(0,229,176,0.08)]">
            <div className="text-[#00E5B0] mr-3 text-xs font-medium tracking-widest uppercase opacity-60">CMD</div>
            <Command.Input
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent text-[#E5E7EB] text-sm outline-none placeholder:text-[#94A3B8] font-['Inter']"
              autoFocus
            />
            <button
              onClick={() => setOpen(false)}
              className="text-[#94A3B8] hover:text-[#E5E7EB] transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <Command.List className="max-h-[320px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[#94A3B8]">
              No commands found.
            </Command.Empty>

            {commands.map((group) => (
              <Command.Group
                key={group.group}
                heading={group.group}
                className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:tracking-[0.15em] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-[#94A3B8]"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={item.label}
                    onSelect={() => {
                      item.action();
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-[#94A3B8] data-[selected=true]:bg-[rgba(0,229,176,0.07)] data-[selected=true]:text-[#E5E7EB] hover:bg-[rgba(0,229,176,0.07)] hover:text-[#E5E7EB] transition-all duration-150 outline-none"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                    >
                      <item.icon size={14} style={{ color: item.color }} />
                    </div>
                    <span>{item.label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-[rgba(0,229,176,0.08)] flex items-center gap-4 text-[10px] text-[#94A3B8]">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[rgba(0,229,176,0.08)] font-mono">↑↓</kbd>
              navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[rgba(0,229,176,0.08)] font-mono">↵</kbd>
              select
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[rgba(0,229,176,0.08)] font-mono">ESC</kbd>
              close
            </span>
          </div>
        </Command>
      </div>
    </div>
  );
}
