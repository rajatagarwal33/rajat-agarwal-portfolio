// src/data/projects.js

export const projects = [
  {
    id: 1,
    title: "CRML-VIS — Automated Requirements Visualization",
    description:
      "CLI tool that converts CRML code into editable Draw.io UML diagrams.",
    image: "/images/projects/CRMLVIS.png",
    category: "Compilers & CLI Tools",
    technologies: ["JavaScript", "ANTLR", "CLI Tooling", "Draw.io XML", "Linux", "Bash/Shell"],
    demoUrl: "",
    githubUrl: "https://github.com/rajatagarwal33/Masters-Thesis---CRMLVIS",
  },

  {
    id: 2,
    title: "PanoraGuard — Real-Time Security Surveillance Platform",
    description:
      "Real-time surveillance system with live alarms and dashboards.",
    image: "/images/projects/PanoraGuard.png",
    category: "Full Stack (Hardware + Software)",
    technologies: ["JavaScript", "Python (Flask)", "REST APIs", "WebSockets", "Distributed Systems", "C (Embedded)"],
    demoUrl: "",
    githubUrl: "https://github.com/rajatagarwal33/PanoraGuard",
  },

  {
    id: 3,
    title: "AuctionIt — Real-Time Auction Platform (MERN)",
    description:
      "Real-time MERN auction app with live bidding and auth.",
    image: "/images/projects/AuctionIt.png",
    category: "Full Stack Web Application",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "REST APIs", "Firebase", "Postman"],
    demoUrl: "",
    githubUrl: "https://github.com/rajatagarwal33/AuctionIt",
  },
];

export const categories = [
  "All",
  "Compilers & CLI Tools",
  "Full Stack (Hardware + Software)",
  "Full Stack Web Application",
];
