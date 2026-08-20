import React from 'react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-category-grid">
          {skillCategories.map((group, idx) => (
            <div key={idx} className="skill-group-card">
              <h3>{group.category}</h3>
              <div className="skills-flex">
                {group.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-chip">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}