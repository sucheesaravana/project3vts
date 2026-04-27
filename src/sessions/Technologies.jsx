import React from "react";
import "./Technologies.css";

/* 🔹 Icons */
import {
  FaReact,
  FaVuejs,
  FaNodeJs,
  FaPython,
  FaAws,
  FaDocker
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiFlutter
} from "react-icons/si";

import { FaMobileAlt } from "react-icons/fa";

function Technologies() {
  const frontend = [
    { name: "React.js", icon: <FaReact /> },
    { name: "Vue.js", icon: <FaVuejs /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  ];

  const backend = [
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Python", icon: <FaPython /> },
    { name: "PostgreSQL", icon: <SiPostgresql /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Redis", icon: <SiRedis /> },
  ];

  const cloudMobile = [
    { name: "AWS", icon: <FaAws /> },
    { name: "Azure", icon: <FaAws /> },
    { name: "Flutter", icon: <SiFlutter /> },
    { name: "React Native", icon: <FaMobileAlt /> },
    { name: "Docker", icon: <FaDocker /> },
  ];

  return (
    <div className="tech-container">

      {/* 🔹 Frontend */}
      <h2 className="tech-title">Frontend Technologies</h2>
      <div className="tech-grid">
        {frontend.map((item, index) => (
          <div className="tech-card" key={index}>
            <div className="tech-icon">{item.icon}</div>
            <p>{item.name}</p>
          </div>
        ))}
      </div>

      {/* 🔹 Backend */}
      <h2 className="tech-title">Backend & Database</h2>
      <div className="tech-grid">
        {backend.map((item, index) => (
          <div className="tech-card" key={index}>
            <div className="tech-icon">{item.icon}</div>
            <p>{item.name}</p>
          </div>
        ))}
      </div>

      {/* 🔹 Cloud & Mobile */}
      <h2 className="tech-title">Cloud & Mobile</h2>
      <div className="tech-grid">
        {cloudMobile.map((item, index) => (
          <div className="tech-card" key={index}>
            <div className="tech-icon">{item.icon}</div>
            <p>{item.name}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Technologies;