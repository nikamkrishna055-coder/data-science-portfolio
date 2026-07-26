import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ui/ProjectCard";
import CodeWindow from "@/components/ui/CodeWindow";
import { PORTFOLIO_PROJECTS } from "@/lib/utils";
import { Code2, FolderGit2 } from "lucide-react";

export default function ProjectsPage() {
  const featuredCodeSample = `import pandas as pd
from sklearn.cluster import KMeans

# Customer RFM Segmentation Matrix
df = pd.read_csv("transactions.csv")
rfm = df.groupby('customer_id').agg({
    'recency': 'min',
    'frequency': 'count',
    'monetary': 'sum'
})

# Train KMeans Model
kmeans = KMeans(n_clusters=4, random_state=42)
rfm['Cluster'] = kmeans.fit_predict(rfm)
print("Segment Counts:\\n", rfm['Cluster'].value_counts())`;

  return (
    <div className="space-y-12 py-4">
      <PageHeader
        badge="Portfolio Work"
        title="Machine Learning & Data Science Projects"
        description="Explore end-to-end data pipelines, predictive models, exploratory data analysis studies, and full-stack analytical applications."
      />

      {/* Code Snippet Highlight */}
      <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6 sm:p-8 backdrop-blur-xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              <Code2 className="h-4 w-4" />
              <span>Production Pipeline Snippet</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              End-to-End Machine Learning Workflow
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Every project follows rigorous data science practices: clean feature engineering, 
              hyperparameter optimization, validation splitting, and transparent metric reporting.
            </p>
          </div>

          <div className="lg:col-span-6">
            <CodeWindow
              title="customer_segmentation.py"
              code={featuredCodeSample}
              language="python"
            />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
            <FolderGit2 className="h-6 w-6 text-indigo-400" />
            <span>All Projects ({PORTFOLIO_PROJECTS.length})</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
