import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <header id="about" className="hero-section">
      <div className="hero-content">
        <span className="badge">{personalInfo.location}</span>
        <h1>Hi, I'm <span className="highlight">{personalInfo.name}</span></h1>
        <h2>{personalInfo.role}</h2>
        <p className="hero-bio">{personalInfo.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href={`mailto:${personalInfo.email}`} className="btn btn-secondary">Contact Me</a>
        </div>
        <div className="contact-quick">
          <span>{personalInfo.email}</span> • <span>{personalInfo.phone}</span>
        </div>
      </div>
    </header>
  );
}