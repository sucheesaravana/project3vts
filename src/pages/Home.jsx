import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import x12 from "../assets/x12.png"; 
import x1 from "../assets/x1.png"; 
import Process from "../sessions/Process";
import x3 from "../assets/x3.png"; 
import x20 from "../assets/x20.png"; 
import x7 from "../assets/x7.png"; 
import x2 from "../assets/x2.png";
import x23 from "../assets/x23.webp";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";
import { FaDatabase, FaShoppingCart, FaUsers } from "react-icons/fa"; 

function Home() {
  return (
    <div className="home">



      {/* 🔹 Top Section (Left + Right) */}
      <div className="hero-section">
        {/* Left Side */}
        <div className="hero-left">
          <h1>
            Transforming <br />
            Businesses Through <br />
            <span>Smart Digital Solutions</span>
          </h1>
          <p>
            Vetri IT Solutions delivers innovative web, mobile,
            software, cloud, and AI-powered solutions for modern businesses.
          </p>
          <div className="hero-buttons">
            <Link to="/contact">
              <button className="btn-primary">Get Free Consultation</button>
            </Link>
            <button className="btn-secondary">View Services</button>
          </div>
        </div>
        {/* Right Side */}
        <div className="hero-right">
          <img src={x12} alt="hero" />
        </div>
      </div>


      {/* 🔹 Cards Section */}
      <div className="hcard-section">
        <div className="hcard">
          <h3>250+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="hcard">
          <h3>120+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="hcard">
          <h3>10+</h3>
          <p>Years Experience</p>
        </div>
        <div className="hcard">
          <h3>24/7</h3>
          <p>Technical Support</p>
        </div>
      </div>




{/* 🔹 Premium Services Section */}
<div className="premium-section">
  <h2>Our Premium Services</h2>
  <p>
    Comprehensive digital solutions tailored to elevate your business
    operations and user experiences.
  </p>
  <div className="premium-cards">
    <div className="premium-card">
      <div className="icon">💻</div>
      <h3>Website Development</h3>
      <p>Custom, scalable, and secure web applications tailored to your business needs.</p>
    </div>
    <div className="premium-card">
      <div className="icon">📱</div>
      <h3>Mobile App Development</h3>
      <p>High-performance iOS and Android applications with modern technologies.</p>
    </div>
    <div className="premium-card">
      <div className="icon">{"</>"}</div>
      <h3>Software Solutions</h3>
      <p>Robust enterprise software architecture for operational efficiency.</p>
    </div>
    <div className="premium-card">
      <div className="icon">☁️</div>
      <h3>Cloud & DevOps</h3>
      <p>Seamless cloud integration and automated deployment pipelines for modern infrastructure.</p>
    </div>
    <div className="premium-card">
      <div className="icon">🤖</div>
      <h3>UI/UX Design</h3>
      <p>Engaging and digital intuitive digital experience centered around user behaviour</p>
    </div>
    <div className="premium-card">
      <div className="icon">🔒</div>
      <h3>Digital Marketing and SEO</h3>
      <p>Data-Driven Strategies to increase visibility and drive organic growth.</p>
    </div>
  </div>
</div>




{/* 🔹 Why Choose Us Section */}
<div className="why-section">
  {/* Left Image */}
  <div className="why-left">
    <img src={x1} alt="why choose us" />
  </div>
  {/* Right Content */}
  <div className="why-right">
    <h3>Your Trusted technology Partner</h3>
    <p>
      We help Startup enterprises grow by providing innovative, scalableand reliable technology solution that drive business success. We provide high-quality digital solutions with a focus on innovation,
      performance, and customer satisfaction.
    </p>
    <ul>
      <li>Experienced Team</li>
      <li>On Time Delivery</li>
      <li>Custom Solutions</li>
      <li>Affordable Pricing</li>
    </ul>
  </div>
</div>



 <div className="featured-section">
      <h2>Featured Solutions</h2>
      <p>
        Pre built and customizable platform to accelerate your digital
        transformation journey.
      </p>

      <div className="featured-cards">

        {/* Card 1 */}
        <div className="featured-card">
          <div className="icon-circle">
            <FaDatabase />
          </div>
          <h3>ERP Management System</h3>
          <p>
            Streamline your business operations with comprehensive,
            modular ERP solutions.
          </p>
          <span className="learn-more">Learn More →</span>
        </div>

        {/* Card 2 */}
        <div className="featured-card">
          <div className="icon-circle">
            <FaShoppingCart />
          </div>
          <h3>E-Commerce Platform</h3>
          <p>
            Scalable online retail solutions with advanced inventory
            and payment management.
          </p>
          <span className="learn-more">Learn More →</span>
        </div>

        {/* Card 3 */}
        <div className="featured-card">
          <div className="icon-circle">
            <FaUsers />
          </div>
          <h3>CRM & Automation</h3>
          <p>
            Enhance customer relationships and automate repetitive
            business workflows easily.
          </p>
          <span className="learn-more">Learn More →</span>
        </div>

      </div>
    </div>


<Process />

<div className="h-featured-section">
  <h2>Featured Case Studies</h2>
  <p>
     Explore how we have helped businesses achieve their goals through technology.
  </p>
  <div className="h-featured-cards">
    {/* Card 1 */}
    <div className="h-featured-card">
       <img src={x3} alt="hero" /><br /><br />
      <button>WEBSITE</button><br /><br />
      <p>Student Dashboard</p><br />
      <span className="View Case Study">View Case Study</span>
    </div>
    {/* Card 2 */}
    <div className="h-featured-card">
       <img src={x20} alt="hero" /><br /><br />
      <button>RETAIL</button><br /><br />
      <p>Global E-Commerce App</p><br />
      <span className="View Case Study">View Case Study</span>
    </div>
    {/* Card 3 */}
    <div className="h-featured-card">
       <img src={x7} alt="hero" /><br /><br />
      <button>HEALTH-CARE</button><br /><br />
      <p>Patient Management CRM</p><br />
      <span className="View Case Study">View Case Study</span>
    </div>
  </div>
</div>




{/* 🔹 Testimonials Section */}
<div className="testimonial-section">

<h2>What Our Clients Say</h2>
<p>
Real feedback from businesses that have partnered with Vetri IT Solutions.
</p>
</div>

<div className="testimonial-cards">
{/* Card 1 */}
<div className="testimonial-card dashed">
<p className="quote">
"Vetri IT Solutions completely transformed our business operations with
their outstanding custom software. Highly recommended!"
</p>
<div className="client">
<img src={x2} alt="client" />
<div>
<h4>Sarah Jenkins</h4>
<span>CEO, TechGrowth</span>
</div>
</div>
</div>

{/* Card 2 */}
<div className="testimonial-card dashed">
<p className="quote">
"Vetri IT Solutions completely transformed our business operations with
their outstanding custom software. Highly recommended!"
</p>
<div className="client">
<img src={x2} alt="client" />
<div>
<h4>Marcus Reynolds</h4>
<span>Founder, RetailFast</span>
</div>
</div>
</div>

{/* Card 3 */}
<div className="testimonial-card dashed">
<p className="quote">
"Their cloud integration strategy saved us thousands of dollars and made
our infrastructure incredibly resilient."
</p>
<div className="client">
<img src={x2} alt="client" />
<div>
<h4>Elena Wong</h4>
<span>Founder, RetailFast</span>
</div>
</div>
</div>
</div>

  

 <div className="contact-container">

      {/* LEFT SIDE */}
      <div className="contact-left">
        <h2>Get in Touch</h2>

        <form>
          <label>Name</label>
          <input type="text" placeholder="John Doe" />

          <label>Email Address</label>
          <input type="email" placeholder="john@example.com" />

          <label>Phone Number</label>
          <input type="text" placeholder="+1 (555) 000-0000" />

          <label>Service Required</label>
          <input type="text" placeholder="Software Development" />

          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* RIGHT SIDE */}
      <div className="contact-right">
        <h2>Contact Information</h2>

        <div className="info-item">
          <FaMapMarkerAlt className="h-icon" />
          <div>
            <h4>Office Address</h4>
            <p>123 Innovation Boulevard, Tech District, NY 10001</p>
          </div>
        </div>

        <div className="info-item">
          <FaPhoneAlt className="h-icon" />
          <div>
            <h4>Phone Number</h4>
            <p>+1 (800) 123-4567</p>
          </div>
        </div>

        <div className="info-item">
          <FaEnvelope className="h-icon" />
          <div>
            <h4>Email Address</h4>
            <p>hello@vetri-it.com</p>
          </div>
        </div>

        <div className="info-item">
          <FaClock className="h-icon" />
          <div>
            <h4>Business Hours</h4>
            <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
          </div>
        </div>

        {/* Optional image */}
        <div className="contact-image">
          <img src={x23} alt="map" />
        </div>
      </div>
  </div>




</div>
);
}
export default Home;