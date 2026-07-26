import Link from "next/link";
import { Mail, Activity, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-800/80 bg-slate-950/80 text-slate-400 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Col 1: Brand & Status */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <Sparkles className="h-5 w-5 text-cyan-400" />
              <span>Krishna Nikam</span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Aspiring Data Scientist & Full-Stack Developer specializing in Machine Learning, 
              predictive modeling, statistical analysis, and interactive telemetry web applications.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Data Science & AI Internships</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-cyan-400 transition-colors">
                  Machine Learning Projects
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-cyan-400 transition-colors">
                  Tech Stack & Skills
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-cyan-400 transition-colors">
                  Experience & Timeline
                </Link>
              </li>
              <li>
                <Link href="/health" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <Activity className="h-3 w-3 text-cyan-400" />
                  <span>API Telemetry</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Socials & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Connect
            </h4>
            <div className="flex flex-col space-y-2.5 text-xs">
              <a
                href="https://github.com/nikamkrishna055-coder"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <GithubIcon className="h-4 w-4 text-slate-400" />
                <span>GitHub Profile</span>
              </a>
              <a
                href="mailto:nikamkrishna055@gmail.com"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                <span>Direct Email</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <LinkedinIcon className="h-4 w-4 text-slate-400" />
                <span>LinkedIn Network</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {currentYear} Krishna Nikam. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-400">
            Engineered with Next.js App Router, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
