import Link from "next/link";
import ProjectCard from "@/components/ui/ProjectCard";
import StatCard from "@/components/ui/StatCard";
import CodeWindow from "@/components/ui/CodeWindow";
import { PORTFOLIO_PROJECTS } from "@/lib/utils";
import { 
  BrainCircuit, 
  Target, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  Terminal,
  Database,
  LineChart
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function Home() {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 3);

  const samplePythonCode = `import pandas as pd
import xgboost as xgb
from sklearn.model_selection import train_test_split

# 1. Load Dataset & Feature Engineering
df = pd.read_csv("telecom_churn.csv")
X = df.drop(columns=["churn_target"])
y = df["churn_target"]

# 2. Train Optimized Ensemble Model
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = xgb.XGBClassifier(n_estimators=300, learning_rate=0.03)
model.fit(X_train, y_train)

# 3. Model Accuracy & Evaluation
accuracy = model.score(X_test, y_test)
print(f"✅ Model Accuracy: {accuracy * 100:.2f}%") # 94.8%`;

  return (
    <div className="space-y-20 py-6 sm:py-10">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/80 p-6 sm:p-12 lg:p-16 backdrop-blur-xl">
        {/* Background Decorative Mesh Glows */}
        <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-indigo-600/20 blur-[100px] animate-glow" />
        <div className="absolute -bottom-20 -left-20 -z-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-[100px] animate-glow" />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Hero Text */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-mono font-semibold text-cyan-300 shadow-sm">
              <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" />
              <span>FlyRank AI Intern & Data Scientist</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Transforming Raw Data Into{" "}
              <span className="gradient-text-indigo-cyan">Predictive Intelligence</span>
            </h1>

            <p className="text-lg font-medium text-slate-300 sm:text-xl">
              Hi, I&apos;m <span className="font-bold text-white">Krishna Nikam</span> — Aspiring Data Scientist & Full-Stack Developer.
            </p>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Specializing in Machine Learning algorithms, statistical data analysis, 
              predictive modeling with Python & SQL, and building high-performance 
              interactive data applications.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all hover:scale-[1.02]"
              >
                <span>Explore ML Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:border-slate-600 hover:bg-slate-800 transition-colors"
              >
                <span>Get In Touch</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive Code Snippet Window */}
          <div className="lg:col-span-5">
            <CodeWindow
              title="pipeline_model.py"
              code={samplePythonCode}
              language="python"
            />
          </div>
        </div>
      </section>

      {/* METRICS STATS COUNTER */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Model Accuracy"
          value="94.8%"
          subtext="ROC-AUC on XGBoost Ensemble"
          icon={Target}
          color="cyan"
        />
        <StatCard
          label="ML Projects"
          value="6+"
          subtext="Completed End-to-End Pipelines"
          icon={BrainCircuit}
          color="indigo"
        />
        <StatCard
          label="Datasets Processed"
          value="500k+"
          subtext="Total Rows Cleaned & Modeled"
          icon={Database}
          color="emerald"
        />
        <StatCard
          label="Tech Stack"
          value="10+"
          subtext="Python, SQL, ML & Next.js Tools"
          icon={Layers}
          color="violet"
        />
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              <Terminal className="h-4 w-4" />
              <span>Showcase</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Featured Data Science Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* TECHNICAL COMPETENCIES / SKILLS PREVIEW */}
      <section className="rounded-3xl border border-slate-800 bg-slate-950/60 p-8 backdrop-blur-xl space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
            Core Toolkit
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technologies & Frameworks
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6 text-center">
          {[
            { name: "Python", cat: "Data & ML", icon: BrainCircuit },
            { name: "SQL", cat: "Databases", icon: Database },
            { name: "Scikit-Learn", cat: "Modeling", icon: Target },
            { name: "XGBoost", cat: "Ensembles", icon: Layers },
            { name: "Pandas", cat: "Wrangling", icon: LineChart },
            { name: "Next.js", cat: "Web Apps", icon: Terminal },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 transition-all hover:border-indigo-500/40 hover:bg-slate-900"
              >
                <div className="rounded-xl bg-indigo-500/10 p-3 text-cyan-400 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="mt-3 text-sm font-bold text-white">{item.name}</span>
                <span className="text-[10px] text-slate-400 font-mono mt-0.5">{item.cat}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* FLYRANK INTERNSHIP BANNER */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 via-slate-950 to-cyan-950/60 p-8 sm:p-10 backdrop-blur-xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>FlyRank AI Internship Highlight</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
              Accelerating AI-Assisted Data Science Workflows
            </h3>
            <p className="max-w-xl text-sm text-slate-300">
              Applied machine learning practices, exploratory data analysis, and 
              scalable Next.js frontend telemetry during the FlyRank AI Internship program.
            </p>
          </div>

          <a
            href="https://github.com/nikamkrishna055-coder/data-science-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-700 px-6 py-3.5 text-sm font-semibold text-white hover:border-cyan-400 hover:text-cyan-400 transition-colors shrink-0 shadow-lg"
          >
            <GithubIcon className="h-4 w-4" />
            <span>Star Repository on GitHub</span>
          </a>
        </div>
      </section>
    </div>
  );
}
