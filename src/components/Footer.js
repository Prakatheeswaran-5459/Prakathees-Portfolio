import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaWhatsapp} from "react-icons/fa";
import "../Footer.css"

const Footer = () => {
  return (
    <footer className="py-4">
      <Container>
        <Row className="align-items-center">
          {/* Name and Title */}
          <Col md={4} className="text-center text-md-start mb-3 mb-md-0">
            <h4 className="text-light fw-bold mb-1">PRAKATHESWARAN M</h4>
            <p className="text-secondary mb-0">Maths Graduate & Aspiring Web Developer</p>
          </Col>

          {/* Contact Information */}
          <Col md={4} className="text-center mb-3 mb-md-0">
            <div className="footer-contact">
              <div className="contact-item d-flex justify-content-center align-items-center mb-1">
                <FaEnvelope size={16} className="text-primary me-2" />
                <span className="text-light">pragatheeswar2003@gmail.com</span>
              </div>
              <div className="contact-item d-flex justify-content-center align-items-center">
                <FaPhone size={16} className="text-primary me-2" />
                <span className="text-light">6374738326</span>
              </div>
            </div>
          </Col>

          {/* Social Links */}
          <Col md={4} className="text-center text-md-end">
            <div className="social-links">
              <a  href="https://www.linkedin.com/in/prakatheeswaran/" className="social-link me-3">
                <FaLinkedin size={20} />
              </a>
              <a href="https://github.com/Prakatheeswaran-5459" className="social-link me-3">
                <FaGithub size={20} />
              </a>
              <a href="mailto:pragatheeswar2003@mail.com" className="social-link me-3">
                <FaEnvelope size={28} />
              </a>
              <a href="https://wa.me/6374738326?text=Hello%20Prakatheeswaran%2C%20I%20came%20across%20your%20portfolio!" className="social-link">
                <FaWhatsapp size={28}  />
              </a>
            </div>
          </Col>
        </Row>
        
        {/* Copyright */}
        <Row>
          <Col className="text-center mt-3">
            <p className="text-secondary mb-0">
              © {new Date().getFullYear()} PRAKATHESWARAN M. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;