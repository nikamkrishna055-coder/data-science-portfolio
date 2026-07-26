"use client";

import PageHeader from "@/components/PageHeader";
import { Mail, MessageSquare, Send, CheckCircle2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function ContactPage() {
  return (
    <div className="space-y-12 py-4">
      <PageHeader
        badge="Get in Touch"
        title="Contact & Network"
        description="Let&apos;s discuss Data Science internship opportunities, machine learning projects, or technical collaborations."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Direct Contact Cards */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 backdrop-blur-xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-cyan-400" />
              <span>Contact Channels</span>
            </h3>

            <div className="space-y-4">
              <a
                href="mailto:nikamkrishna055@gmail.com"
                className="group flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 transition-all hover:border-cyan-500/40 hover:bg-slate-900"
              >
                <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Direct Email
                  </span>
                  <p className="text-sm font-semibold text-white group-hover:text-cyan-400 transition-colors">
                    nikamkrishna055@gmail.com
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">Best for internship & career inquiries</p>
                </div>
              </a>

              <a
                href="https://github.com/nikamkrishna055-coder"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 transition-all hover:border-indigo-500/40 hover:bg-slate-900"
              >
                <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400 group-hover:scale-110 transition-transform">
                  <GithubIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    GitHub Repositories
                  </span>
                  <p className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                    nikamkrishna055-coder
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">View source code & Jupyter notebooks</p>
                </div>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 transition-all hover:border-emerald-500/40 hover:bg-slate-900"
              >
                <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400 group-hover:scale-110 transition-transform">
                  <LinkedinIcon className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Professional Network
                  </span>
                  <p className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    Krishna Nikam
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">Connect on LinkedIn</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form Interface */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl space-y-6">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">Send a Direct Message</h3>
              <p className="text-xs text-slate-400">
                Fill out the message parameters below to initiate an inquiry.
              </p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-semibold text-slate-300">Your Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Alex Johnson"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-semibold text-slate-300">Your Email</label>
                  <input
                    type="email"
                    placeholder="e.g., alex@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-slate-300">Subject</label>
                <input
                  type="text"
                  placeholder="Data Science Internship / Opportunity"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-slate-300">Message</label>
                <textarea
                  rows={4}
                  placeholder="Hi Krishna, I reviewed your Data Science portfolio..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all hover:scale-[1.01]"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Messages are routed directly to nikamkrishna055@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
