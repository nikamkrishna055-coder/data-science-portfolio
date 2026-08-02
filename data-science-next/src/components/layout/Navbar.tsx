"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BrainCircuit, 
  User, 
  FolderGit2, 
  Cpu, 
  Briefcase, 
  Mail, 
  Activity, 
  Menu, 
  X,
  Sparkles
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { label: "Home", href: "/", icon: BrainCircuit },
    { label: "About", href: "/about", icon: User },
    { label: "Projects", href: "/projects", icon: FolderGit2 },
    { label: "Skills", href: "/skills", icon: Cpu },
    { label: "Experience", href: "/experience", icon: Briefcase },
    { label: "Contact", href: "/contact", icon: Mail },
    { label: "Playground", href: "/playground", icon: Sparkles },
    { label: "Health", href: "/health", icon: Activity },
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-800/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link 
          href="/" 
          className="group flex items-center gap-3 text-lg font-bold tracking-tight text-white transition-opacity"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-slate-950 font-mono text-xs font-bold text-cyan-400">
              <Sparkles className="h-5 w-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-base font-extrabold tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              Krishna Nikam
            </span>
            <span className="font-mono text-[10px] text-cyan-400 tracking-wider uppercase font-semibold">
              Data Science & AI
            </span>
          </div>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden md:block" aria-label="Main Navigation">
          <ul className="flex items-center gap-1 rounded-full border border-slate-800 bg-slate-950/60 p-1.5 backdrop-blur-md">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`relative flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/20"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: GitHub CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/nikamkrishna055-coder/data-science-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-cyan-400 transition-all shadow-sm"
          >
            <GithubIcon className="h-4 w-4 text-cyan-400" />
            <span>GitHub</span>
          </a>

          {/* Mobile Drawer Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950/95 px-4 pb-6 pt-3 backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <nav aria-label="Mobile Navigation">
            <ul className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-indigo-600/30 text-cyan-400 border border-cyan-400/30"
                          : "text-slate-300 hover:bg-slate-900 hover:text-white"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
