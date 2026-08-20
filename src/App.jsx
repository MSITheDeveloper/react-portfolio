import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import './App.css';

export default function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Education />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Md Saib Idris • Built with React & Vite</p>
      </footer>
    </div>
  );
}