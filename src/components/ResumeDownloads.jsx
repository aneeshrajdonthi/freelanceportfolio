import React from 'react';
import { resumes } from '../data/portfolioData';
import { FileText, Download } from 'lucide-react';

export default function ResumeDownloads() {
  return (
    <section id="resume" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <p className="section-label">Resume</p>
        <h2 className="section-title">One-page resume for each role</h2>
        <p className="section-desc">
          Pick the role you're hiring for. Each version leads with the most relevant experience and projects.
        </p>

        <div className="resume-grid">
          {resumes.map(r => (
            <a key={r.file} href={r.file} target="_blank" rel="noreferrer" className="card resume-card">
              <FileText size={20} color="var(--accent-amber)" />
              <span className="resume-role">{r.role}</span>
              <Download size={16} className="resume-dl" />
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .resume-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 2.5rem;
        }
        .resume-card {
          display: flex; align-items: center; gap: 0.75rem;
          padding: 1.1rem 1.25rem;
          color: var(--text-primary); text-decoration: none;
          font-weight: 600; font-size: 0.95rem;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .resume-card:hover {
          transform: translateY(-3px);
          border-color: var(--border-glow);
        }
        .resume-dl { margin-left: auto; color: var(--text-muted); }
        @media (max-width: 860px) { .resume-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 560px) { .resume-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
