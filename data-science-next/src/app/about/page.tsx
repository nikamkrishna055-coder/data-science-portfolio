import PageHeader from "@/components/PageHeader";
import { User, GraduationCap, Target, Lightbulb, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-12 py-4">
      <PageHeader
        badge="About Krishna Nikam"
        title="Passionate Data Scientist & Developer"
        description="A comprehensive overview of my technical journey, career objectives, academic background, and core analytical methodology."
      />

      {/* Main Bio Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Story & Background */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl space-y-4">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
              <User className="h-6 w-6 text-cyan-400" />
              <span>Background & Career Vision</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Hi, I&apos;m <strong className="text-white">Krishna Nikam</strong>, an aspiring Data Scientist 
              and Full-Stack Developer based in India. I completed my engineering diploma 
              and am currently pursuing a Bachelor&apos;s degree while sharpening my practical skills 
              in Python, SQL, Machine Learning algorithms, and data visualization.
            </p>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              My core objective is to bridge raw data and decision-making by building end-to-end 
              predictive pipelines, exploratory data analysis dashboards, and user-friendly software. 
              Through hands-on projects and the <strong className="text-cyan-400">FlyRank AI Internship</strong>, 
              I continually refine my understanding of data science principles and AI-assisted workflows.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
              <div className="rounded-lg bg-indigo-500/10 p-2.5 w-fit text-indigo-400">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Analytical Rigor</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Prioritizing clean data pre-processing, statistical significance testing, 
                and rigorous model evaluation metrics over black-box guessing.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
              <div className="rounded-lg bg-cyan-500/10 p-2.5 w-fit text-cyan-400">
                <Lightbulb className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Continuous Innovation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Leveraging state-of-the-art AI tools, ensemble algorithms (XGBoost, LightGBM), 
                and modern web frameworks (Next.js App Router).
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Key Details & Quick Stats */}
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 backdrop-blur-xl space-y-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white">
              <GraduationCap className="h-5 w-5 text-indigo-400" />
              <span>Education & Quick Info</span>
            </h3>

            <ul className="space-y-4 text-xs">
              <li className="border-b border-slate-800 pb-3">
                <span className="text-slate-500 block uppercase font-mono text-[10px]">Degree</span>
                <span className="text-white font-semibold">Bachelor of Technology (B.Tech - Pursuing)</span>
              </li>
              <li className="border-b border-slate-800 pb-3">
                <span className="text-slate-500 block uppercase font-mono text-[10px]">Diploma</span>
                <span className="text-white font-semibold">Diploma in Engineering (Completed)</span>
              </li>
              <li className="border-b border-slate-800 pb-3">
                <span className="text-slate-500 block uppercase font-mono text-[10px]">Location</span>
                <span className="text-white font-semibold">India</span>
              </li>
              <li>
                <span className="text-slate-500 block uppercase font-mono text-[10px]">Primary Tools</span>
                <span className="text-cyan-400 font-mono font-semibold">Python, SQL, ML, Next.js, Git</span>
              </li>
            </ul>

            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Open to Opportunities</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Currently seeking Data Science & AI Engineering internships or junior developer roles.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
