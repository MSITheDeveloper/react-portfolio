import React from 'react';
import { education, achievements } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Education & Achievements</h2>
        
        <div className="edu-card">
          <div className="edu-header">
            <div>
              <h3>{education.institution}</h3>
              <p className="edu-degree">{education.degree}</p>
            </div>
            <div className="edu-meta">
              <span>{education.duration}</span>
              <span className="edu-cgpa">CGPA: {education.cgpa}</span>
            </div>
          </div>
          <div className="coursework">
            <strong>Key Coursework: </strong>
            <span>{education.coursework.join(', ')}</span>
          </div>
        </div>

        <div className="achievements-list">
          {achievements.map((item, idx) => (
            <div key={idx} className="achievement-item">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}