import React from "react";
import "./About.css";
import x5 from "../assets/x5.png";
import x17 from "../assets/x17.png";
import x2 from "../assets/x2.png";
import { FaBullseye, FaEye,FaStethoscope,  FaUniversity,  FaShoppingCart,  FaIndustry,  FaGraduationCap,  FaTruck } from "react-icons/fa";

/* 🔹 Services Data */
const services = [
  {
    title: "Healthcare",
    desc: "Secure telemedicine platforms, EHR integration, and patient systems.",
    icon: <FaStethoscope />
  },
  {
    title: "Finance & Banking",
    desc: "FinTech apps, payment gateways, blockchain, fraud detection.",
    icon: <FaUniversity />
  },
  {
    title: "Retail & E-Commerce",
    desc: "Omnichannel platforms, POS systems, inventory solutions.",
    icon: <FaShoppingCart />
  },
  {
    title: "Manufacturing",
    desc: "IoT solutions, automation, predictive maintenance.",
    icon: <FaIndustry />
  },
  {
    title: "Education",
    desc: "E-learning platforms, campus systems, virtual classrooms.",
    icon: <FaGraduationCap />
  },
  {
    title: "Logistics & Supply",
    desc: "Fleet tracking, route optimization, warehouse automation.",
    icon: <FaTruck />
  }
];

/* 🔹 Team Data */
const team = [
  { name: "Rajesh Vetri", role: "Founder & CEO", img: x17 },
  { name: "Priya Sharma", role: "Chief Technology Officer", img: x2 },
  { name: "Anil Kumar", role: "Chief Operations Officer", img: x17 },
  { name: "Sarah Jenkins", role: "Head of Design", img: x2 }
];


const About = () => {
  return (
    <div className="about-container">

      {/* HERO */}
      <section className="hero1">
        <h1>About Vetri IT Solutions</h1>
        <p>
          We are a team of passionate technologists dedicated to driving
          innovation and empowering businesses through cutting-edge digital solutions.
        </p>
      </section>

      {/* ABOUT */}
      <section className="about-section">
        <div className="about-image">
          <img
            src={x5}
            alt="tech"
          />
        </div>

        <div className="about-content">
          <h2>Your Trusted Technology Partner</h2>
          <p>
            Founded with a vision to revolutionize the digital landscape,
            Vetri IT Solutions has been at the forefront of technological innovation.
            We help startups and enterprises accelerate growth by delivering scalable solutions.
          </p>

          <p>
            Our commitment to excellence, transparent communication, and agile
            methodologies ensures every project is executed flawlessly.
          </p>

          <div className="features1">
            <div>Experienced Team</div>
            <div>Custom Solutions</div>
            <div>On-Time Delivery</div>
            <div>Affordable Pricing</div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          <h2>250+</h2>
          <p>Projects Completed</p>
        </div>

        <div className="stat-card">
          <h2>120+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="stat-card">
          <h2>10+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat-card">
          <h2>24/7</h2>
          <p>Technical Support</p>
        </div>
      </section>



      {/* MISSION & VISION */}
      <section className="mv-section">
  
  <div className="mv-card">
    <div className="mv-icon mission">
      <FaBullseye />
    </div>
    <h3>Our Mission</h3>
    <p>
      To empower businesses globally by delivering innovative,
      high-quality technology solutions that solve complex challenges.
    </p>
  </div>

  <div className="mv-card">
    <div className="mv-icon vision">
      <FaEye />
    </div>
    <h3>Our Vision</h3>
    <p>
      To be the globally recognized technology partner known for
      quality, innovation, and long-term value creation.
    </p>
  </div>

</section>

      


{/* 🔹 SERVICES / INDUSTRIES */}
      <section className="industries">
        <h2>Industries We Transform</h2>
        <p>
          Our scalable digital solutions are tailored to meet unique
          operational challenges across industries.
        </p>
        <div className="grid">
          {services.map((item, i) => (
            <div className="card" key={i}>
             <div className="iicon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🔹 LEADERSHIP */}
      <section className="leadership">
        <h2>Meet Our Leadership</h2>
        <p className="sub">
          The visionaries guiding Vetri IT Solutions towards excellence.
        </p>

        <div className="team">
          {team.map((member, i) => (
            <div className="member" key={i}>
              <img src={member.img} alt={member.name} />
              <h4>{member.name}</h4>
              <span>{member.role}</span>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;