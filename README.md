# Aneesh Raj Donthi: Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Vercel-f59e0b.svg?style=for-the-badge&logo=vercel)](https://freelanceportfolio-teal.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-aneeshrajdonthi-06b6d4.svg?style=for-the-badge&logo=github)](https://github.com/aneeshrajdonthi)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Aneesh_Raj_Donthi-0077b5.svg?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/aneeshrajdonthi)

Personal site of **Aneesh Raj Donthi**, AI Engineer at Tata Electronics and NIT Warangal graduate,
open to full-time AI, Data, ML and Backend engineering roles.

Live: https://freelanceportfolio-teal.vercel.app/

## What's on the site

- **Projects**, each with public source code: multi-agent incident resolution (LangGraph, Kafka),
  a lakehouse ELT pipeline (PySpark, dbt, Airflow), LedgerFlow (Java/Spring Boot payments ledger),
  a steel defect classifier (PyTorch → ONNX → FastAPI), AgentGuard, DriftShield, a RAG portal and more.
- **Experience** at Tata Electronics, Outlook Publishing Group and NIT Warangal.
- **Resumes**: one-page PDFs for six roles in `public/resumes/`.

## Editing

All content lives in `src/data/portfolioData.js`. Resume PDFs are generated from the R Markdown
project in the resumes folder and copied into `public/resumes/`.

## Stack

Vite + React 18, custom CSS (dark and light themes), Lucide icons. Deployed on Vercel.

```bash
npm install
npm run dev      # local
npm run build    # production build in dist/
```
