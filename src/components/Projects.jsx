import React from 'react';
import { projects } from '../data/portfolioData';
import { ExternalLink, Code2 } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((item) => (
            <div key={item.id} className="project-card">
              <div className="project-header">
                <h3>{item.title}</h3>
                <span className="project-date">{item.duration}</span>
              </div>
              <ul className="project-bullets">
                {item.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
              <div className="tag-container">
                {item.tech.map((t, idx) => (
                  <span key={idx} className="tech-tag">{t}</span>
                ))}
              </div>
              <div className="card-links">
                <a href={item.github} target="_blank" rel="noreferrer">
                  <Code2 size={16} /> Code
                </a>
                {item.live !== '#' && (
                  <a href={item.live} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}