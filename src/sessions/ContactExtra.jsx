import React, { useState } from "react";
import "./ContactExtra.css";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import {
  FaPlusSquare,
  FaHeadphones
} from "react-icons/fa";

import {
  FiSend,
  FiAward
} from "react-icons/fi";

function ContactExtra() {
  const [openIndex, setOpenIndex] = useState(1);

  const faqs = [
    {
      question: "What IT services do you specialize in?",
      answer:
        "We provide web development, mobile app development, cloud solutions, internships, and placement support.",
    },
    {
      question: "How long does a typical system integration take?",
      answer:
        "Depending on the scope and complexity, a standard integration takes between 4 to 8 weeks from consultation to deployment.",
    },
    {
      question: "Do you offer ongoing 24/7 technical support?",
      answer:
        "Yes, we provide continuous technical support to ensure your systems run smoothly at all times.",
    },
  ];

  return (
    <div className="contact-extra">

      {/* 🔹 Contact Form */}
      <div className="contact-form-box">
        <h2>Send us a message</h2>
        <p>Fill out the form below and our team will get back to you within 24 hours.</p>

        <div className="form-row">
          <input type="text" placeholder="e.g. Jane" />
          <input type="text" placeholder="e.g Doe" />
        </div>

        <input type="email" placeholder="jane@example.com" className="full" />

        <textarea placeholder="How can we help?"></textarea>

        <button className="gradient-btn">Send Message</button>
      </div>

      {/* 🔹 Why Contact */}
      <div className="why-contact">
        <h2>Why Contact Vetri?</h2>
        <p>
          We provide industry-leading IT solutions and education designed to <br />
            empower your business and career.
        </p>

        <div className="why-cards">
          <div className="why-card">
            <div className="why-icon">
                <FaPlusSquare />
            </div>
            <h4>100% Free Consultation</h4>
            <p>Get expert advice without any upfront cost.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">
                <FiSend />
            </div>
            <h4>Quick Project Discussion</h4>
            <p>Fast-track your ideas with immediate response.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">
                <FiAward />
            </div>
            <h4>Career Guidance</h4>
            <p>Bridge the gap between academics and industry.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">
                <FaHeadphones />
            </div>
            <h4>Dedicated Support</h4>
            <p>Reliable assistance whenever you need it.</p>
          </div>
        </div>
      </div>

      {/* 🔹 FAQ */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>

        {faqs.map((item, index) => (
          <div key={index} className="faq-item">
            <div
              className="faq-question"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <h4>{item.question}</h4>
              {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </div>

            {openIndex === index && (
              <p className="faq-answer">{item.answer}</p>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default ContactExtra;