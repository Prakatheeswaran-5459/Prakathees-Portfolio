import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-scroll";
import "../App.css";

const PortfolioNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      className={`custom-navbar ${scrolled ? "scrolled" : ""}`}
      expanded={expanded}
    >
      <Container>
        <Navbar.Brand 
          href="#home" 
          className="navbar-brand"
          onClick={() => setExpanded(false)}
        >
          <span className="logo-text">👨‍💻</span>
          <span className="full-name">Prakatheeswaran</span>
        </Navbar.Brand>
        
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setExpanded(!expanded)}
          className="navbar-toggler"
        >
          <div className={`hamburger ${expanded ? "active" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link 
              activeClass="active"
              to="home"
              spy={true}
              smooth={true}
              duration={500}
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              Home
            </Link>
            <Link 
              to="education"
              spy={true}
              smooth={true}
              duration={500}
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              Education
            </Link>
                        <Link 
              to="experience"
              spy={true}
              smooth={true}
              duration={500}
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              Experience
            </Link>
            <Link 
              to="skills"
              spy={true}
              smooth={true}
              duration={500}
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              Skills
            </Link>
            <Link 
              to="projects"
              spy={true}
              smooth={true}
              duration={500}
              className="nav-link"
              onClick={() => setExpanded(false)}
            >
              Projects
            </Link>
            <Link 
              to="contact"
              spy={true}
              smooth={true}
              duration={500}
              className="nav-link contact-link"
              onClick={() => setExpanded(false)}
            >
              Contact
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default PortfolioNavbar;