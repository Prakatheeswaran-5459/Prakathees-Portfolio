import React from "react";
import { Container, Row, Col, ProgressBar } from "react-bootstrap";
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaBootstrap, 
  FaReact, 
  FaNodeJs 
} from "react-icons/fa";
import { 
  SiJavascript, 
  SiTailwindcss, 
  SiRedux, 
  SiExpress, 
  SiMongodb, 
 
} from "react-icons/si";

const Skills = () => {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={30} />, level: 95, color: "#E34F26" },
    { name: "CSS", icon: <FaCss3Alt size={30} />, level: 90, color: "#1572B6" },
    { name: "JavaScript", icon: <SiJavascript size={30} />, level: 85, color: "#F7DF1E" },
    { name: "Bootstrap", icon: <FaBootstrap size={30} />, level: 88, color: "#7952B3" },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={30} />, level: 82, color: "#06B6D4" },
    { name: "React JS", icon: <FaReact size={30} />, level: 90, color: "#61DAFB" },
    { name: "Redux", icon: <SiRedux size={30} />, level: 80, color: "#764ABC" },
    { name: "Node JS", icon: <FaNodeJs size={30} />, level: 85, color: "#339933" },
    { name: "Express JS", icon: <SiExpress size={30} />, level: 83, color: "#000000" },
    { name: "Mongo DB", icon: <SiMongodb size={30} />, level: 78, color: "#47A248" },
  ];

  return (
    <section id="skills" className="py-5">
      <Container>
        <h2 className="text-center mb-5 text-light fw-bold">Skills</h2>
        <Row className="justify-content-center">
          {skills.map((skill, index) => (
            <Col key={index} xs={6} md={4} lg={3} className="mb-4">
              <div className="skill-card text-center p-3">
                <div className="skill-icon mb-3" style={{ color: skill.color }}>
                  {skill.icon}
                </div>
                <h5 className="text-light mb-3">{skill.name}</h5>
                <div className="skill-progress">
                  <ProgressBar now={skill.level} 
                    style={{ 
                      height: '8px', 
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      borderRadius: '10px'
                    }} 
                  >
                    <ProgressBar 
                      now={skill.level} 
                      style={{ 
                        backgroundColor: skill.color,
                        borderRadius: '10px'
                      }} 
                    />
                  </ProgressBar>
                  <div className="d-flex justify-content-between mt-2">
                    <span className="text-light small">0%</span>
                    <span className="text-light fw-bold">{skill.level}%</span>
                    <span className="text-light small">100%</span>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};


export default Skills;