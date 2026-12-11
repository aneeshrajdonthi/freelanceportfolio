// Everything on the site is driven from this file. Every number here is backed by a
// repo, a results file or Aneesh's own work record; keep it that way when editing.

export const personalInfo = {
  name: "Aneesh Raj Donthi",
  title: "AI & Data Engineer",
  currentRole: "AI Engineer @ Tata Electronics",
  availabilityBadge: "Open to full-time AI, Data, ML & Backend roles",
  tagline: "AI Engineer at Tata Electronics and NIT Warangal graduate. I build production AI and data systems: LLM platforms on AWS Bedrock, Kafka streaming for a semiconductor fab, and an employee super-app used by ~3,000 people that won 1st place at Fabthon 2026.",
  location: "Bengaluru / Ahmedabad, India",
  email: "aneeshrajdonthi1010@gmail.com",
  phone: "+91 9392576787",
  linkedin: "https://www.linkedin.com/in/aneeshrajdonthi",
  github: "https://github.com/aneeshrajdonthi",
  profilePic: "/profilepic.jpg",
  stats: [
    { value: "~3,000", label: "Employees on my super-app" },
    { value: "1st", label: "Fabthon 2026" },
    { value: "99.26%", label: "Defect-model test accuracy" }
  ]
};

// One-page resumes, one per role (public/resumes/).
export const resumes = [
  { role: "AI Engineer", file: "/resumes/Aneesh_Raj_Donthi_AI_Engineer.pdf" },
  { role: "Data Engineer", file: "/resumes/Aneesh_Raj_Donthi_Data_Engineer.pdf" },
  { role: "Machine Learning Engineer", file: "/resumes/Aneesh_Raj_Donthi_ML_Engineer.pdf" },
  { role: "Data Scientist", file: "/resumes/Aneesh_Raj_Donthi_Data_Scientist.pdf" },
  { role: "Backend Engineer", file: "/resumes/Aneesh_Raj_Donthi_Backend_Engineer.pdf" },
  { role: "Software Development Engineer", file: "/resumes/Aneesh_Raj_Donthi_SDE_1.pdf" }
];

export const projects = [
  {
    id: "event-driven-multi-agent-incident-resolution",
    title: "Event-Driven Multi-Agent Incident Resolution",
    subtitle: "LangGraph agents that triage live microservice incidents and propose code patches",
    category: "Agentic AI",
    description: "Consumes microservice logs and metrics from Apache Kafka and runs a LangGraph workflow of triage, root-cause and patch agents, with a human review gate before anything is published back to Kafka. Root-cause search uses hybrid retrieval over the codebase and runbooks plus an AST call-chain graph; LLM calls go through a Redis semantic cache to a vLLM serving layer with a Gemini fallback.",
    techStack: ["Python", "LangGraph", "Apache Kafka", "Qdrant", "BM25", "Redis", "vLLM", "FastAPI", "Kubernetes"],
    highlights: [
      "Stateful multi-agent workflow: triage → root cause → AST-validated patch → human review",
      "Hybrid retrieval: Qdrant dense vectors + BM25, fused with reciprocal rank fusion and cross-encoder reranking",
      "AST call-chain graph to trace a failure to the functions involved",
      "Kubernetes manifests for Kafka, Qdrant, Redis, vLLM and the agent service"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/event-driven-multi-agent-incident-resolution",
    liveUrl: "",
    hasVideo: false
  },
  {
    id: "lakehouse-elt-pipeline",
    title: "Lakehouse ELT Pipeline",
    subtitle: "336,776 real NYC flights through a bronze → silver → gold lake into a star schema",
    category: "Data Engineering",
    description: "Loads every 2013 flight out of New York's three airports, with weather, aircraft and airport data. PySpark lands and cleans the raw files with idempotent monthly partition overwrites; dbt on DuckDB builds a star schema with an incremental fact table; an Airflow 3 DAG runs it month by month with backfill and retries.",
    techStack: ["PySpark", "dbt", "DuckDB", "Apache Airflow 3", "Parquet", "Docker", "GitHub Actions"],
    highlights: [
      "39 dbt data tests, including a month-by-month fact-to-silver reconciliation",
      "Natural-key de-duplication and a rejects zone with the rule each row broke",
      "52,606 flights with unregistered aircraft kept joinable through unknown dimension members",
      "DAG verified end to end on Airflow 3.1.8; unit and idempotency tests in CI"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/lakehouse-elt-pipeline",
    liveUrl: "",
    hasVideo: false
  },
  {
    id: "ledgerflow",
    title: "LedgerFlow",
    subtitle: "Double-entry payments ledger that moves money exactly once",
    category: "Backend",
    description: "A Java 21 / Spring Boot service with the guarantees a payments system needs: an Idempotency-Key on every transfer, optimistic locking with jittered retries so concurrent requests never overdraw an account, double-entry ledger lines, and a transactional outbox that publishes every completed transfer to Kafka without dual writes.",
    techStack: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Apache Kafka", "Redis", "JUnit 5", "Locust"],
    highlights: [
      "Load-tested at 216 transfers/s (p99 620 ms) on a 2-vCPU VM; ledger balanced after 19,416 transfers",
      "30 parallel debits against a balance that covers 10: exactly 10 succeed, balance never negative",
      "Transactional outbox with FOR UPDATE SKIP LOCKED; Redis Lua token-bucket rate limiting",
      "12 integration tests on embedded PostgreSQL, Kafka and Redis, run in GitHub Actions"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/ledgerflow",
    liveUrl: "",
    hasVideo: false
  },
  {
    id: "steel-defect-classifier",
    title: "Steel Surface Defect Classifier",
    subtitle: "PyTorch → ONNX → FastAPI, from training to a served model",
    category: "Machine Learning",
    description: "Fine-tunes an ImageNet-pretrained ResNet-18 on the NEU hot-rolled steel dataset (1,800 images, 6 defect classes) with MLflow tracking, exports to ONNX with an automated parity check, and serves it with FastAPI + ONNX Runtime in a Docker image that does not need PyTorch.",
    techStack: ["PyTorch", "torchvision", "MLflow", "ONNX Runtime", "FastAPI", "Docker", "GitHub Actions"],
    highlights: [
      "99.26% test accuracy, macro F1 0.9926 (2 errors in 270 held-out images)",
      "ONNX and PyTorch agree on the top-1 class for all 270 test images",
      "CPU latency through the API: p50 59 ms, p95 70 ms",
      "CI runs split → train → export → API end to end on generated images"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/steel-defect-classifier",
    liveUrl: "",
    hasVideo: false
  },
  {
    id: "agentguard-ai",
    title: "AgentGuard",
    subtitle: "Guardrails and observability for LLM and multi-agent apps",
    category: "AI Security",
    description: "LLM apps face prompt injection, PII leakage and ungrounded answers. AgentGuard scans prompts for injection and jailbreak patterns, redacts PII before it reaches a model, scores RAG answers for groundedness against the retrieved chunks, and visualizes nested multi-agent traces.",
    techStack: ["FastAPI", "SQLAlchemy", "LangChain", "Gemini", "React", "Docker"],
    highlights: [
      "Prompt-injection and jailbreak scanner",
      "PII redaction before model calls",
      "Groundedness scoring of RAG answers",
      "LangChain callback and Gemini SDK wrapper; P95/P99 latency and token-cost views"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/agentguard-ai",
    liveUrl: "https://agentguard-ai-sigma.vercel.app/",
    hasVideo: false
  },
  {
    id: "driftshield-ai",
    title: "DriftShield AI",
    subtitle: "Fraud scoring with drift detection and champion–challenger retraining",
    category: "MLOps",
    description: "Production models degrade silently when data shifts. DriftShield streams transactions over Server-Sent Events, scores each with an Isolation Forest, runs Kolmogorov–Smirnov tests on rolling windows to detect drift, and retrains a challenger that is shadow-scored beside the champion before promotion.",
    techStack: ["FastAPI", "scikit-learn", "SciPy", "React", "Gemini", "Docker"],
    highlights: [
      "Streaming inference over Server-Sent Events",
      "Per-feature KS-test drift detection",
      "Versioned model registry with champion vs challenger shadow scoring",
      "LLM-written diagnostic reports when drift is flagged"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/driftshield-ai",
    liveUrl: "https://driftshield-ai-theta.vercel.app/",
    hasVideo: true,
    videoUrl: "/videos/driftshield-ai.mp4",
    poster: "/driftshield_video_cover.jpg"
  },
  {
    id: "rag-portal",
    title: "Document RAG Portal",
    subtitle: "Cited answers over your own documents",
    category: "RAG",
    description: "Pairs ChromaDB vector search with SQLite metadata, chunks documents with overlap to keep context, and shows inline citations with similarity scores so every answer can be traced back to its source chunk.",
    techStack: ["FastAPI", "ChromaDB", "SQLite", "Gemini", "React", "Docker"],
    highlights: [
      "PDF, DOCX, TXT and Markdown ingestion",
      "Recursive chunking with 150-character overlap and 768-d embeddings",
      "Citation inspector showing the exact chunk and similarity score",
      "Per-document scope filters applied in the vector query"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/rag-portal",
    liveUrl: "",
    hasVideo: true,
    videoUrl: "/videos/rag-portal.mp4",
    poster: "/rag_portal_video_cover.jpg"
  },
  {
    id: "openpulse-ai",
    title: "OpenPulse AI",
    subtitle: "Turns any public GitHub repo into an architecture map",
    category: "Dev Tooling",
    description: "Parses public GitHub repositories into interactive architecture flowcharts and file trees, with security-audit views and bring-your-own-key LLM assistance for issues.",
    techStack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "GitHub API", "Vitest"],
    highlights: [
      "Interactive architecture flowchart and file-tree visualizer",
      "Bring-your-own-key support for several LLM providers",
      "Static security audit view",
      "Vitest and React Testing Library tests in CI"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/openpulse-ai",
    liveUrl: "https://openpulse-ai.vercel.app/",
    hasVideo: false
  },
  {
    id: "causaltrace-ai",
    title: "CausalTrace AI",
    subtitle: "Causal discovery and root-cause estimation, written from scratch",
    category: "Causal ML",
    description: "Goes beyond correlation on industrial sensor data: NOTEARS structure learning to recover the causal graph, double machine learning for treatment effects, counterfactual search for operator guidance, and conformal prediction intervals. Runs on simulated sensor data generated from a known graph, so the estimates can be checked against the truth.",
    techStack: ["Python", "NumPy", "SciPy", "scikit-learn", "FastAPI", "React"],
    highlights: [
      "NOTEARS DAG discovery with the acyclicity constraint",
      "Double machine learning treatment-effect estimation",
      "Counterfactual search for actionable changes",
      "Split conformal prediction intervals; pytest coverage for each estimator"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/CausalTrace-AI",
    liveUrl: "https://causal-trace-12yh4o14l-aneeshrajdonthis-projects.vercel.app/",
    hasVideo: false
  },
  {
    id: "chronox-quant",
    title: "ChronoX Quant",
    subtitle: "Time-series regimes, conformal bands and SHAP on a simulated market feed",
    category: "Time Series",
    description: "A time-series analytics console on a simulated order-book feed: a Gaussian HMM fitted with Baum-Welch to classify market regimes, adaptive conformal forecast bands, Temporal SHAP attributions, and a NumPy reference implementation of the PatchTST forward pass (untrained; training it in PyTorch on real data is the next step).",
    techStack: ["Python", "NumPy", "SciPy", "FastAPI", "React", "Docker"],
    highlights: [
      "Gaussian HMM regime detector (Baum-Welch EM + Viterbi)",
      "Adaptive conformal inference forecast bands",
      "Temporal SHAP feature attributions",
      "PatchTST patching, RevIN and attention implemented in NumPy"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/ChronoX-Quant",
    liveUrl: "https://chrono-x-quant-687x4hgd8-aneeshrajdonthis-projects.vercel.app/",
    hasVideo: false
  },
  {
    id: "saasify",
    title: "SaaSify Support Agent",
    subtitle: "LLM email triage and drafted replies",
    category: "Agentic AI",
    description: "Classifies and prioritizes support emails, gauges sentiment and drafts context-aware replies with Gemini, grounded in an editable policy knowledge base, with a console that shows the exact prompt and raw model output for every decision.",
    techStack: ["FastAPI", "SQLite", "SQLAlchemy", "React", "Gemini", "Docker"],
    highlights: [
      "Zero-shot classification with sentiment scoring",
      "Policy knowledge base injected into prompts",
      "Prompt and response telemetry console",
      "Offline fallback when no API key is set"
    ],
    githubUrl: "https://github.com/aneeshrajdonthi/saasify-ai-agent",
    liveUrl: "",
    hasVideo: false
  }
];

// Skill areas, each backed by work or a project above.
export const services = [
  {
    id: "genai",
    title: "LLMs, RAG & Agents",
    icon: "Bot",
    description: "LLM platforms on AWS Bedrock, retrieval with hybrid search and citations, multi-agent workflows, guardrails and evaluation.",
    tech: ["AWS Bedrock", "LangGraph", "LangChain", "Qdrant", "ChromaDB", "OpenSearch", "vLLM"]
  },
  {
    id: "ml",
    title: "Machine Learning",
    icon: "TrendingUp",
    description: "Forecasting, classification and anomaly detection with time-aware validation, drift monitoring and honest test-set evaluation.",
    tech: ["scikit-learn", "LightGBM", "SciPy", "Pandas", "MLflow"]
  },
  {
    id: "dl",
    title: "Deep Learning & Computer Vision",
    icon: "Eye",
    description: "Transfer learning for image classification, exported to ONNX and served on CPU.",
    tech: ["PyTorch", "torchvision", "ONNX Runtime", "TensorFlow", "OpenCV"]
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    icon: "Database",
    description: "Batch and streaming pipelines, medallion lakes, dimensional models and data-quality tests.",
    tech: ["Apache Kafka", "PySpark", "dbt", "Apache Airflow", "DuckDB", "MS SQL Server"]
  },
  {
    id: "backend",
    title: "Backend Engineering",
    icon: "Code",
    description: "REST APIs with authentication and RBAC, idempotent payments logic, outbox messaging, rate limiting and load testing.",
    tech: ["Java", "Spring Boot", "Node.js", "FastAPI", "PostgreSQL", "Redis"]
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "Layers",
    description: "Serverless workflows on AWS, containerized services and CI pipelines.",
    tech: ["AWS Lambda", "Step Functions", "DynamoDB", "Docker", "Kubernetes", "GitHub Actions"]
  }
];

export const experiences = [
  {
    role: "AI Engineer",
    company: "Tata Electronics",
    period: "Nov 2025 – Present",
    location: "Bengaluru / Hosur",
    description: [
      "Built a CTO-sponsored serverless knowledge-retention platform: AWS Step Functions orchestrate Lambda, Transcribe and Bedrock to turn expert interviews into Knowledge Cards, indexed in OpenSearch and validated by experts in an Amplify + Cognito portal.",
      "Led architecture and full-stack development of an employee super-app used by ~3,000 employees across the Dholera Mega Fab and GIFT City campuses; won 1st Place at Fabthon 2026, awarded by the CTO.",
      "Streamed live production telemetry (OEE, yield, WIP, throughput) from MS SQL Server through Apache Kafka into NVIDIA Omniverse digital twins at a 2–3 s refresh.",
      "Automated PDF-to-Excel extraction of quality inspection data and built Plotly Dash quality dashboards."
    ],
    skills: ["AWS Bedrock", "Step Functions", "Apache Kafka", "React", "Node.js", "Plotly Dash", "Python", "SQL"]
  },
  {
    role: "Data & AI Engineering Intern",
    company: "Outlook Publishing Group",
    period: "May – Jul 2024",
    location: "Bengaluru, India",
    description: [
      "Built Python and SQL ETL pipelines over 20K+ customer and revenue records.",
      "Tuned window-function queries and automated reporting, cutting turnaround from 2 hours to 30 minutes."
    ],
    skills: ["Python", "SQL", "Power BI", "Tableau"]
  },
  {
    role: "R&D Intern (Computer Vision)",
    company: "NIT Warangal",
    period: "Nov – Dec 2023",
    location: "Warangal, India",
    description: [
      "Built an image-retrieval pipeline with Local Binary Patterns, OpenCV and NumPy, improving runtime by 17%.",
      "Compared CNN transfer learning (TensorFlow/Keras) against k-NN and SVM on the Corel benchmark."
    ],
    skills: ["OpenCV", "NumPy", "TensorFlow", "Keras", "scikit-learn"]
  }
];

export const leadership = [
  { role: "General Secretary", org: "NSS, NIT Warangal", year: "2023" },
  { role: "Head of Logistics", org: "SpringSpree, NIT Warangal", year: "2023" }
];

export const certifications = [
  { title: "Advanced Software Engineering", issuer: "Walmart USA / Forage" },
  { title: "AI Job Simulation", issuer: "Cognizant / Forage" },
  { title: "AI Virtual Experience", issuer: "Tata / Forage" },
  { title: "Data Visualisation", issuer: "Tata / Forage" }
];
