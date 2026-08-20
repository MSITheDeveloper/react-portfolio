export const personalInfo = {
  name: "Md Saib Idris",
  role: "Software Engineer & Full-Stack Developer",
  location: "Kolkata, India",
  phone: "+91 9771892983",
  email: "saibidris536@gmail.com",
  tagline: "Computer Science graduate specializing in AI-integrated web applications, full-stack systems, and algorithmic problem solving.",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/in/"
};

export const education = {
  institution: "Techno India University",
  location: "Kolkata, India",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  cgpa: "7.97 / 10.0",
  duration: "Nov 2022 – Jul 2026",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks"
  ]
};

export const skillCategories = [
  {
    category: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "C++", "C"]
  },
  {
    category: "Frontend & Backend Development",
    skills: ["React", "Node.js", "Express", "HTML5", "CSS3", "Streamlit"]
  },
  {
    category: "Databases & Cloud",
    skills: ["MySQL", "MongoDB", "AWS"]
  },
  {
    category: "Core Concepts",
    skills: ["DSA", "OOP", "REST APIs"]
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "VS Code", "Linux OS", "Postman"]
  }
];

export const projects = [
  {
    id: 1,
    title: "AI Career Intelligence Platform",
    duration: "Jan 2026 – Jun 2026",
    tech: ["Python", "Streamlit", "Google Gemini API", "PyPDF2", "Plotly"],
    bullets: [
      "Architected an end-to-end AI career analysis pipeline using PyPDF2 and Gemini API to parse complex PDF resumes and generate structured skill-gap reports.",
      "Implemented structured JSON prompt engineering to maintain deterministic outputs, reducing API response parsing errors.",
      "Built an interactive Streamlit dashboard featuring Plotly data visualizations and an AI interview mentor capable of multi-turn conversational preparation."
    ],
    github: "https://github.com/",
    live: "#"
  },
  {
    id: 2,
    title: "Full-Stack Portfolio Application",
    duration: "Jun 2026 – Jul 2026",
    tech: ["React", "Node.js", "Express", "JavaScript", "HTML5", "CSS3"],
    bullets: [
      "Developed a responsive, component-driven web application using React and modular CSS, ensuring cross-device compatibility.",
      "Integrated backend REST endpoints using Node.js and Express to manage dynamic contact workflows and project data.",
      "Implemented Git feature-branching workflows and automated continuous deployment using GitHub and Vercel."
    ],
    github: "https://github.com/",
    live: "#"
  },
  {
    id: 3,
    title: "Algorithmic Sudoku Solver",
    duration: "Mar 2025 – May 2025",
    tech: ["Java", "Algorithms", "OOP"],
    bullets: [
      "Engineered an automated 9x9 puzzle solver utilizing recursive backtracking and constraint propagation to eliminate invalid state branches early.",
      "Optimized recursive search space, reducing unnecessary execution overhead for complex grid configurations.",
      "Applied Object-Oriented principles and defensive programming techniques to validate grid integrity and handle custom edge cases."
    ],
    github: "https://github.com/",
    live: "#"
  }
];

export const achievements = [
  {
    title: "Algorithmic Problem Solving",
    description: "Solved 150+ Data Structures and Algorithms (DSA) problems across competitive programming platforms including LeetCode and GeeksforGeeks."
  },
  {
    title: "Version Control & Collaboration",
    description: "Maintained structured repositories with active version control, clean documentation, and standard commit practices across all personal projects."
  }
];