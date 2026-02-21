import React from "react";
import { Container, Row, Col, Badge, Card } from "react-bootstrap";
import "../Experiance.css";

const Experience = () => {
  return (
    <section id="experience" className="py-5">
      <Container>
        <h2 className="text-center mb-5 text-light fw-bold section-title">
          Experience
        </h2>

        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="experience-card mb-4">
              <Card.Body className="p-4">
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h4 className="text-primary mb-1">Clarisco Solutions Pvt Ltd</h4>
                    <p className="text-secondary mb-0">MERN Stack Intern</p>
                  </div>
                  <div className="text-end">
                    <p className="text-light mb-1">25/06/2025 - 27/08/2025</p>
                    <p className="text-secondary">2 Months</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-light mb-4">
                  Worked as a <strong className="text-primary">Full-Stack Intern</strong>, 
                  gaining hands-on experience in building web applications with modern technologies. 
                  Contributed to real-time features, optimized backend APIs, and improved UI/UX design.
                </p>

                {/* Projects */}
                <h6 className="text-secondary fw-bold mb-2">Projects & Contributions:</h6>
                <ul className="text-light mb-4">
                  <li>Built a task manager app with user authentication (JWT & 2FA)</li>
                  <li>Implemented real-time chat feature using Socket.IO</li>
                  <li>Developed reusable React components and state management with Redux</li>
                  <li>Worked with RESTful APIs and MongoDB database operations</li>
                </ul>

                {/* Skills */}
                <h6 className="text-secondary fw-bold mb-2">Skills:</h6>
                <div className="skills-badges">
                  <Badge className="skill-badge me-2 mb-2">MongoDB</Badge>
                  <Badge className="skill-badge me-2 mb-2">Express.js</Badge>
                  <Badge className="skill-badge me-2 mb-2">React.js</Badge>
                  <Badge className="skill-badge me-2 mb-2">Redux</Badge>
                  <Badge className="skill-badge me-2 mb-2">Node.js</Badge>
                  <Badge className="skill-badge me-2 mb-2">Socket.IO</Badge>
                  <Badge className="skill-badge me-2 mb-2">REST API</Badge>
                  <Badge className="skill-badge me-2 mb-2">Full-Stack Development</Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Experience;
