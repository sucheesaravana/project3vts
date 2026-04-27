import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <>
      {/* 🔹 CTA Section */}
      <section className="cta">
        <h2>Ready to Transform Your Business?</h2>

        <p>
          Partner with Vetri IT Solutions to build innovative, scalable, and secure digital products.
          Let’s discuss your project and discover how we can help you achieve your goals today.
        </p>

        <div className="buttons">
          <button className="btn white">Get Free Consultation</button>
          <button className="btn outline">Contact Our Experts</button>
        </div>
      </section>

      {/* 🔹 Footer Section */}
      <footer className="footer">
        <div className="footer-grid">

          <div>
            <h3>Vetri IT Solutions</h3>
            <p>
              Delivering innovative web, mobile, and software solutions for modern businesses worldwide.
            </p>
            <div className="social-icons">
                <FaFacebookF />
                <FaTwitter />
                <FaInstagram />
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li>About Us</li>
              <li>Our Process</li>
              <li>Portfolio</li>
              <li>Testimonials</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li>Website Development</li>
              <li>Mobile App Development</li>
              <li>Software Solutions</li>
              <li>Cloud & DevOps</li>
              <li>UI/UX Design</li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
              <li>Security</li>
            </ul>
          </div>

        </div>
      </footer>
    </>
  );
}
export default Footer;