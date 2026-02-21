import React from "react";
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import "../Projects.css";
import TodoApp2FAImage from "../assets/2fa.png"
import EmployeeManagementImage from "../assets/employee.png"
import ExpenseTrackingImage from "../assets/expesive.png"

const Projects = () => {
  const projects = [
    {
      title: "To-Do App with 2FA",
      description: "A to-do list application with secure login, OTP verification, and Google Authenticator-based 2FA",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Google Authenticator", "Cloudinary"],
      image: TodoApp2FAImage,
      liveUrl: "https://to-do-app-with-two-factor-authentic.vercel.app/",   // 🔗 Replace with your deployed link
      sourceCode: "https://github.com/Prakatheeswaran-5459/ToDO-App-With-Two-Factor-Authentication.git" // 🔗 Replace with your repo
    },
    {
      title: "Employee Management System",
      description: "An employee management form system with CRUD operations and secure backend",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      image: EmployeeManagementImage,
      liveUrl: "https://employee-managemant-form.vercel.app/",  // 🔗 Replace with your deployed link
      sourceCode: "https://github.com/Prakatheeswaran-5459/Employee-Managemant-form.git" // 🔗 Replace with your repo
    },
    {
      title: "Expense Tracking App",
      description: "A personal finance tracker that helps users manage income and expenses with Redux state management",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Redux"],
      image: ExpenseTrackingImage,
      liveUrl: "https://expensive-tracking-coral.vercel.app/",   // 🔗 Replace with your deployed link
      sourceCode: "https://github.com/Prakatheeswaran-5459/expensive-tracking.git" // 🔗 Replace with your repo
    }
  ];

  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-center mb-5 text-light fw-bold section-title">Projects</h2>
        <Row className="justify-content-center">
          {projects.map((project, index) => (
            <Col key={index} lg={4} md={6} className="mb-5">
              <div className="project-card">
                <div className="project-image">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="img-fluid"
                  />
                  <div className="project-overlay">
                    <Button 
                      variant="outline-light" 
                      size="sm" 
                      onClick={() => window.open(project.liveUrl, "_blank")}
                    >
                      View Project
                    </Button>
                    <Button 
                      variant="light" 
                      size="sm" 
                      className="ms-2"
                      onClick={() => window.open(project.sourceCode, "_blank")}
                    >
                      Source Code
                    </Button>
                  </div>
                </div>
                <div className="project-content">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} className="tech-badge me-2 mb-2">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
        <div className="text-center">
          <button className="btn btn-primary me-3" onClick={() => window.location.href = "/projects"}>View All Projects</button>
        </div>
      </Container>
    </section>
  );
};

export default Projects;
