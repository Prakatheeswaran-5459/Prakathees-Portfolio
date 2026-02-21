import React from "react";
import { Container, Row, Col, Button, Badge, Navbar } from "react-bootstrap";
import "../Projects.css";
import Footer from "./Footer";
import taskManagerImage from "../assets/Screenshot (497).png"
import weatherAppImage from "../assets/Screenshot (498).png"
import bulkMailImage from "../assets/Screenshot (499).png"
import studentListImage from "../assets/Screenshot (500).png"
import loginSystemImage from "../assets/Screenshot (501).png"
import counterAppImage from "../assets/Screenshot (502).png"
import perfumyImage from "../assets/Screenshot (503).png"
import dogsGalleryImage from "../assets/Screenshot (504).png" 
import TodoApp2FAImage from "../assets/2fa.png"
import EmployeeManagementImage from "../assets/employee.png"
import ExpenseTrackingImage from "../assets/expesive.png"
import ReduxProjectImage from "../assets/redux.png"
import ECommerceWebsiteImage from "../assets/ecommerce.png"
import AuthenticationSystemImage from "../assets/authentication.png"

const ViewAllProjects = () => {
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
  },
  {
    title: "Redux Project",
    description: "A full-stack MERN project demonstrating Redux for global state management",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Redux"],
    image: ReduxProjectImage,
    liveUrl: "https://redux-project-chi.vercel.app/",   // 🔗 Replace with your deployed link
    sourceCode: "https://github.com/Prakatheeswaran-5459/Redux-Project.git" // 🔗 Replace with your repo
  },
  {
    title: "Basic E-Commerce Website",
    description: "A simple full-stack e-commerce site with user authentication and Redux state management",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Redux", "Google Authenticator"],
    image: ECommerceWebsiteImage,
    liveUrl: "https://basic-e-commerce-app-one.vercel.app/",   // 🔗 Replace with your deployed link
    sourceCode: "https://github.com/Prakatheeswaran-5459/Basic-E-Commerce-App.git" // 🔗 Replace with your repo
  },
  {
    title: "Authentication System",
    description: "A secure authentication system with signup, login, OTP, and JWT-based session management",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    image: AuthenticationSystemImage,
    liveUrl: "https://authentication-mern-theta.vercel.app/",   // 🔗 Replace with your deployed link
    sourceCode: "https://github.com/Prakatheeswaran-5459/Authentication_mern.git" // 🔗 Replace with your repo
  },
    {
      title: "Task Manager",
      description: "Simple to-do application with task management functionality",
      technologies: ["React", "JavaScript", "CSS", "Express.js", "MongoDB" ,"node.js"],
      image: taskManagerImage,
      liveUrl: "https://task-manager-tau-drab-50.vercel.app/", // 👉 replace with your live demo link
      codeUrl: "https://github.com/Prakatheeswaran-5459/task-manager.git"
    },
    {
      title: "Weather App",
      description: "Weather application displaying temperature and weather conditions",
      technologies: ["React", "Weather API", "CSS"],
      image: weatherAppImage,
      liveUrl: "https://weatherapp-react-eddh.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/weatherapp-react.git"
    },
    {
      title: "BuildMail",
      description: "Bulk email sending application with Excel file upload capability",
      technologies: ["React", "Node.js","Express JS" ,"Mongodb", "Excel processing"],
      image: bulkMailImage,
      liveUrl: "https://bulkmail-rosy.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/bulkmail.git"
    },
    {
      title: "Student List",
      description: "Student management application with favorite selection feature",
      technologies: ["React", "JavaScript", "CSS"],
      image: studentListImage,
      liveUrl: "https://addtofavorites-react.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/addtofavorites-react.git"
    },
    {
      title: "Actodo List",
      description: "User authentication interface with login/signup functionality todo app",
      technologies: ["React", "Authentication", "CSS"],
      image: loginSystemImage,
      liveUrl: "https://actodo-react-two.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/actodo-react.git"
    },
    {
      title: "Counter App",
      description: "Number counter application with random number generation feature",
      technologies: ["React", "JavaScript", "CSS"],
      image: counterAppImage,
      liveUrl: "https://counter-random-number-react.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/Counter-RandomNumber-react.git"
    },
    {
      title: "Perfumy",
      description: "E-commerce website for perfumes with product listings",
      technologies: ["HTML", "CSS", "JavaScript"],
      image: perfumyImage,
      liveUrl: "https://perfumy-project-blush.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/perfumy-project.git"
    },
    {
      title: "Dogs Gallery",
      description: "Dog breed gallery with search functionality and weather widget",
      technologies: ["React", "CSS", "Weather API"],
      image: dogsGalleryImage,
      liveUrl: "https://dogs-gallery-react.vercel.app/",
      codeUrl: "https://github.com/Prakatheeswaran-5459/dogs-gallery-React.git"
    }
  ];

  return (
    <>

      <section id="projects" className="py-5 mt-5">
        <Container>
          <h2 className="text-center mb-5 text-light fw-bold section-title">
            Projects
          </h2>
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
                        as="a"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project
                      </Button>
                      <Button
                        variant="light"
                        size="sm"
                        className="ms-2"
                        as="a"
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source Code
                      </Button>
                    </div>
                  </div>
                  <div className="project-content">
                    <h4 className="project-title">{project.title}</h4>
                    <p className="project-description">
                      {project.description}
                    </p>
                    <div className="project-technologies">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          className="tech-badge me-2 mb-2"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <Footer />
    </>
  );
};

export default ViewAllProjects;
