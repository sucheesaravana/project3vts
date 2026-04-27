import React from "react";
import x4 from "../assets/x4.png";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import ContactExtra from "../sessions/ContactExtra";

function Contact() {
  return (
    <div className="contact">

      {/* 🔹 Top Section (Left + Right) */}
      <div className="contact-hero">
        {/* left Side */}
        <div className="hero-left">
          <h1>
            Let's Build Your <br />
            <span>Future Together</span>
          </h1>
          <p>
            Contact Vetri IT systems Pvt Ltd Solutions, web development, internship,
            online courses, placement and business consultation.
          </p>
          <div className="contact-hero-button">
            {/* <Link to="/contact"> */}
              <button className="btn-1">Call Now</button>
            {/* </Link> */}
            <button className="btn-2">Send Enquiry </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="hero-contact-right">
          <img src={x4} alt="hero" />
        </div>
      </div>


      <div className="contact-cards">

        <div className="c-card">
          <FaPhoneAlt className="c-card-icon" />
          <h3>Phone Support</h3>
          <p>+91 98765 43210</p>
          <p>+91 86542136789</p>
        </div>

        <div className="c-card">
          <FaEnvelope className="c-card-icon" />
          <h3>Email Address</h3>
          <p>vetritechnologysolution@gmail.com</p>
        </div>

        <div className="c-card">
          <FaMapMarkerAlt className="c-card-icon" />
          <h3>Office Address</h3>
          <p>Surandai Bus Stand Backside</p>
          <p>Surandai, Tenkasi-627859</p>
        </div>

        <div className="c-card">
          <FaClock className="c-card-icon" />
          <h3>Working Hours</h3>
          <p>Monday - Saturday</p>
          <p>9.00AM - 6.00PM</p>
        </div>
      </div>

<ContactExtra />
</div>
  );
};
export default Contact;
