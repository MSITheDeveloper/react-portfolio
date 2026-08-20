# 🚀 Full-Stack & Frontend Developer Portfolio

A modern, component-driven personal portfolio web application built with **React**, **Vite**, and **CSS3**. Engineered for performance, responsive accessibility across devices, and structured data segregation.

---

## 📌 Features

- **⚡ Fast Build & HMR**: Bundled with Vite for instant Hot Module Replacement and optimized asset delivery.
- **📱 Responsive Architecture**: Fluid layouts using CSS Grid and Flexbox, fully optimized for mobile, tablet, and desktop viewports.
- **🧩 Modular Component Design**: Reusable and decoupled React components (`Hero`, `Skills`, `Projects`, `Education`).
- **🗃️ Centralized Data Management**: Single-source-of-truth configuration file (`portfolioData.js`) allowing instant UI content updates without altering layout logic.
- **🎨 Modern Dark UI**: Sleek, developer-focused aesthetic built with customizable CSS custom properties (variables).

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 / 19
- **Bundler & Build Tool**: Vite
- **Styling**: CSS3 (Modern CSS Variables, Flexbox, CSS Grid)
- **Icons**: Lucide React
- **Code Quality**: ESLint

---

## 📂 Project Structure

```text
portfolio-website/
├── public/              # Static public assets
├── src/
│   ├── components/      # Modular UI components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Education.jsx
│   ├── data/
│   │   └── portfolioData.js  # Centralized portfolio content
│   ├── App.css          # Global styling & CSS variables
│   ├── App.jsx          # Root layout & component assembly
│   ├── index.css        # Base reset
│   └── main.jsx         # Application entry point
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js