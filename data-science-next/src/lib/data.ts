import { Project, SkillCategory, ExperienceItem } from "@/types";

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "customer-churn",
    title: "Customer Churn Predictive Pipeline",
    category: "Machine Learning",
    description:
      "End-to-end classification system identifying high-risk customer attrition for telecom services using feature importance evaluation and ensemble methods.",
    dataset: "Telco Customer Churn (7,043 records)",
    algorithm: "XGBoost & Random Forest Classifier",
    metric: "ROC-AUC Score",
    metricValue: "94.8%",
    tags: ["Python", "XGBoost", "Scikit-Learn", "Pandas", "SHAP"],
    githubUrl: "https://github.com/nikamkrishna055-coder/data-science-portfolio",
    demoUrl: "/projects",
    featured: true,
    codeSnippet: `import xgboost as xgb
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score

# Train XGBoost Classifier
model = xgb.XGBClassifier(n_estimators=200, learning_rate=0.05, max_depth=6)
model.fit(X_train, y_train)

# Predict & Evaluate ROC-AUC
y_pred_proba = model.predict_proba(X_test)[:, 1]
score = roc_auc_score(y_test, y_pred_proba)
print(f"ROC-AUC Score: {score:.4f}") # Output: 0.9482`,
  },
  {
    id: "sales-forecasting",
    title: "Quarterly Revenue Sales Forecasting",
    category: "Data Analysis",
    description:
      "Time-series predictive modeling engine predicting revenue trends, seasonal variance, and anomaly detection across multi-region retail stores.",
    dataset: "Retail Sales Dataset (100k+ rows)",
    algorithm: "FB Prophet & ARIMA",
    metric: "MAPE Error Rate",
    metricValue: "3.2%",
    tags: ["Python", "Prophet", "Statsmodels", "Plotly", "SQL"],
    githubUrl: "https://github.com/nikamkrishna055-coder/data-science-portfolio",
    demoUrl: "/projects",
    featured: true,
    codeSnippet: `from prophet import Prophet

# Initialize Prophet model with holiday effects
model = Prophet(yearly_seasonality=True, weekly_seasonality=True)
model.fit(sales_df)

# Forecast 90-day future horizon
future = model.make_future_dataframe(periods=90)
forecast = model.predict(future)
print(forecast[['ds', 'yhat', 'yhat_lower', 'yhat_upper']].tail())`,
  },
  {
    id: "customer-segmentation",
    title: "Customer Segmentation & Behavioral Clustering",
    category: "Machine Learning",
    description:
      "Unsupervised machine learning segmentation grouping e-commerce buyers into distinct persona cohorts based on RFM analysis.",
    dataset: "Online Retail II (541,909 transactions)",
    algorithm: "K-Means & DBSCAN",
    metric: "Silhouette Score",
    metricValue: "0.78",
    tags: ["Python", "K-Means", "Seaborn", "RFM Analysis", "PCA"],
    githubUrl: "https://github.com/nikamkrishna055-coder/data-science-portfolio",
    demoUrl: "/projects",
    featured: true,
    codeSnippet: `from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

# Dimensionality reduction via PCA
pca = PCA(n_components=2)
rfm_pca = pca.fit_transform(rfm_scaled)

# Optimal K-Means Clustering
kmeans = KMeans(n_clusters=4, random_state=42)
clusters = kmeans.fit_predict(rfm_pca)`,
  },
  {
    id: "movie-recommendation",
    title: "Hybrid Movie Recommendation Engine",
    category: "Deep Learning",
    description:
      "Recommendation system combining content-based item filtering and matrix factorization collaborative filtering for personalized user recommendations.",
    dataset: "MovieLens 20M Dataset",
    algorithm: "Cosine Similarity & SVD",
    metric: "RMSE",
    metricValue: "0.871",
    tags: ["Python", "Surprise Lib", "Cosine Similarity", "NumPy"],
    githubUrl: "https://github.com/nikamkrishna055-coder/data-science-portfolio",
    featured: false,
  },
  {
    id: "credit-risk-scoring",
    title: "Financial Credit Risk Assessment Model",
    category: "Machine Learning",
    description:
      "Risk assessment algorithm evaluating loan applicant default probability using logistic regression and gradient boosted decision trees.",
    dataset: "German Credit Risk Dataset",
    algorithm: "LightGBM & Logistic Regression",
    metric: "Precision Rate",
    metricValue: "92.4%",
    tags: ["Python", "LightGBM", "Scikit-Learn", "Imbalanced-Learn"],
    githubUrl: "https://github.com/nikamkrishna055-coder/data-science-portfolio",
    featured: false,
  },
  {
    id: "telemetry-dashboard",
    title: "Next.js AI Telemetry Dashboard",
    category: "Full-Stack Data",
    description:
      "Real-time web application monitoring machine learning API endpoints, response latency, dynamic data fetching, and model health status.",
    dataset: "Live JSON Placeholder API",
    algorithm: "Async Server Components",
    metric: "Response Time",
    metricValue: "42ms",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    githubUrl: "https://github.com/nikamkrishna055-coder/data-science-portfolio",
    demoUrl: "/health",
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Data Science & Machine Learning",
    iconName: "BrainCircuit",
    description:
      "Core statistical modeling, feature engineering, and predictive algorithms.",
    skills: [
      { name: "Python (NumPy, Pandas)", level: 95, badge: "Expert" },
      { name: "Scikit-Learn & ML Algorithms", level: 90, badge: "Advanced" },
      { name: "XGBoost, LightGBM & Ensemble", level: 85, badge: "Advanced" },
      { name: "Exploratory Data Analysis (EDA)", level: 95, badge: "Expert" },
      {
        name: "Statistical Modeling & Hypothesis Testing",
        level: 80,
        badge: "Proficient",
      },
    ],
  },
  {
    title: "Databases & Data Processing",
    iconName: "Database",
    description:
      "Efficient querying, data cleaning, and relational database management.",
    skills: [
      {
        name: "SQL (Queries, Joins, Aggregations)",
        level: 90,
        badge: "Advanced",
      },
      { name: "PostgreSQL & MySQL", level: 85, badge: "Advanced" },
      {
        name: "Data Wrangling & Pipeline Automation",
        level: 90,
        badge: "Advanced",
      },
    ],
  },
  {
    title: "Data Visualization & Web Apps",
    iconName: "BarChart3",
    description:
      "Transforming complex datasets into clear visual stories & web interfaces.",
    skills: [
      { name: "Matplotlib & Seaborn", level: 92, badge: "Expert" },
      { name: "Plotly & Interactive Charts", level: 85, badge: "Advanced" },
      { name: "React & Next.js App Router", level: 88, badge: "Advanced" },
      { name: "Tailwind CSS & Responsive UI", level: 92, badge: "Expert" },
    ],
  },
  {
    title: "Developer Tools & Workflow",
    iconName: "Wrench",
    description:
      "Version control, AI-assisted development, and modern IDE workflows.",
    skills: [
      { name: "Git & GitHub Workflow", level: 90, badge: "Advanced" },
      {
        name: "Jupyter Notebooks & Google Colab",
        level: 95,
        badge: "Expert",
      },
      { name: "VS Code & AI-Assisted Dev", level: 92, badge: "Expert" },
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "flyrank-internship",
    role: "Data Science & AI Developer Intern",
    company: "FlyRank AI Internship",
    period: "2026 - Present",
    type: "Internship",
    description:
      "Engaged in hands-on data science projects, machine learning pipeline development, and modern AI-assisted software workflows.",
    highlights: [
      "Built predictive machine learning classification models with >90% precision rates.",
      "Utilized Python, SQL, and Pandas for exploratory data analysis across large-scale datasets.",
      "Integrated modern Next.js server-side web applications for interactive telemetry visualization.",
    ],
    technologies: ["Python", "Scikit-Learn", "SQL", "Next.js", "Git", "AI Tools"],
  },
  {
    id: "bachelor-degree",
    role: "Bachelor's Degree in Technology",
    company: "University Degree Studies",
    period: "Pursuing",
    type: "Education",
    description:
      "Focusing on Computer Science, Applied Mathematics, Data Structures, Algorithms, and Machine Learning techniques.",
    highlights: [
      "Advanced coursework in Probability, Statistics, and Discrete Mathematics.",
      "Completed hands-on software engineering assignments and database architecture projects.",
    ],
    technologies: ["Mathematics", "Statistics", "Data Structures", "Python", "SQL"],
  },
  {
    id: "diploma-tech",
    role: "Diploma in Engineering & Technology",
    company: "Technical Institute",
    period: "Completed",
    type: "Education",
    description:
      "Gained strong foundational knowledge in programming logic, hardware-software integration, and database management.",
    highlights: [
      "Graduated with distinction.",
      "Developed web development applications and database management capstone project.",
    ],
    technologies: ["C++", "Java", "HTML/CSS", "SQL", "Computer Networks"],
  },
];
