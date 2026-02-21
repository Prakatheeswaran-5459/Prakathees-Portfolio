import React, { useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-scroll";
import AOS from "aos";
import "aos/dist/aos.css";
import reactLogo from "../assets/react.png";
import jsLogo from "../assets/js.png";
import nodeLogo from "../assets/node.png";
import profileImage from "../assets/prakatheeswarn img.jpg";
import myImg from '../assets/my img.jpeg'
import "../App.css";

const Hero = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center">
          {/* Image Column */}
          <Col
            xs={12}
            md={5}
            className="text-center mb-5 mb-md-0 order-1 order-md-2"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <div className="profile-container">
              <img src={myImg} className="profile" alt="Profile" />
              <div
                className="stacked-logos"
                data-aos="fade-down"
                data-aos-anchor-placement="top-bottom"
              >
                <div className="logo-card card-1">
                  <img src={reactLogo} alt="React" width="50" />
                </div>
                <div className="logo-card card-2">
                  <img src={jsLogo} alt="JavaScript" width="50" />
                </div>
                <div className="logo-card card-3">
                  <img src={nodeLogo} alt="Node.js" width="50" />
                </div>
              </div>
            </div>
          </Col>

          {/* Content Column */}
          <Col
            xs={12}
            md={7}
            className="order-2 order-md-1"
            data-aos="fade-up"
            data-aos-anchor-placement="top-bottom"
          >
            <div className="hero-content">
              <h2 className="fw-bold">
                Hi, I'm <span className="text-primary">Prakatheeswaran</span>
              </h2>
              <h4 className="text-secondary">Full-Stack Developer</h4>
              <p className="mt-3">
                Aspiring MERN stack developer with a passion for learning and
                problem-solving, always eager to explore new technologies and
                create impactful solutions.
              </p>
              
              {/* Social Icons */}
              <div
                className="social-icons mt-4"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <a
                  href="https://www.linkedin.com/in/prakatheeswaran/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link me-3"
                >
                  <FaLinkedin size={28} />
                </a>

                <a
                  href="https://github.com/Prakatheeswaran-5459"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link me-3"
                >
                  <FaGithub size={28} />
                </a>

                <a
                  href="mailto:pragatheeswar2003@mail.com"
                  className="social-link me-3"
                >
                  <FaEnvelope size={28} />
                </a>

                <a
                  href="https://wa.me/6374738326?text=Hello%20Prakatheeswaran%2C%20I%20came%20across%20your%20portfolio!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <FaWhatsapp size={28} />
                </a>
              </div>
              
              {/* Buttons */}
              <div
                className="btn-group mt-4"
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
              >
                <a
                  href="https://drive.google.com/file/d/1jMBGieAesbuNf0PsFEbheoaHgKA0V_Q7/view?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                >
                  <Button variant="primary" className="me-3">
                    View Resume
                  </Button>
                </a>

                <Link to="contact" spy={true} smooth={true} duration={500}>
                  <Button variant="outline-primary">Get In Touch</Button>
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
