import React from "react";
import "./Service.css";

import x5 from "../assets/x5.png";
import x6 from "../assets/x6.png";
import x7 from "../assets/x7.png";
import x1 from "../assets/x1.png";
import x19 from "../assets/x19.png";
import x14 from "../assets/x14.jpg";
import Technologies from "../sessions/Technologies";

const nservices = [
  {
    title: "Website Development",
    desc: "Custom, scalable, and secure web applications tailored to your business needs.",
    points: [
      "React & Vue.js Frontends",
      "Scalable Node.js Backends",
      "Secure Cloud Architectures",
      "Progressive Web Apps (PWAs)"
    ],
    img: x19
  },
  {
    title: "Mobile App Development",
    desc: "High-performance iOS and Android applications with modern frameworks.",
    points: [
      "Native iOS & Android Apps",
      "Flutter Apps",
      "High Performance UI",
      "API Integrations"
    ],
    img: x14
  },
  {
    title: "Software Solutions",
    desc: "Enterprise software designed for automation and scalability.",
    points: [
      "ERP & CRM Systems",
      "Process Automation",
      "System Modernization",
      "Secure Platforms"
    ],
    img: x5
  },
  {
    title: "Cloud & DevOps",
    desc: "Cloud migration and CI/CD pipelines for modern infrastructure.",
    points: [
      "AWS & Azure",
      "CI/CD Automation",
      "Kubernetes",
      "Monitoring"
    ],
    img: x1
  },
  {
    title: "UI/UX Design",
    desc: "User-centered design with modern UI/UX principles.",
    points: [
      "User Research",
      "Wireframes",
      "UI Design",
      "Testing"
    ],
    img: x6
  },
  {
    title: "Digital Marketing",
    desc: "Strategies to improve visibility and drive traffic.",
    points: [
      "SEO",
      "PPC Ads",
      "Social Media",
      "Optimization"
    ],
    img: x7
  }
];

/* 🔹 Main Component */
const Service = () => {
  return (
    <>
      {/* 🔹 SERVICES SECTION */}
      <section className="nservices">
        <h1>Our Premium Services</h1>

        <p className="nsubtitle">
          End to End technology solutions designed to accelerate your business growth.
        </p>

        <div className="ngrid">
          {nservices.map((item, index) => (
            <div className="ncard" key={index}>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p className="ndesc">{item.desc}</p>

              <ul>
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
<Technologies />
     </>
  );
};

export default Service;