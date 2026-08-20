import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <span className="nav-logo">Saib.dev</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
        </div>
      </div>
    </nav>
  );
}