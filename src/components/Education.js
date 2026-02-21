import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../Education.css";

const Education = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const educationData = [
    {
      title: "Master of Computer Applications (MCA)",
      institution: "Madurai Kamaraj University College",
      duration: "2023 – 2025",
      description:
        "Focused on software engineering, algorithms, and web development.",
      align: "right",
    },
    {
      title: "MERN Stack Development Course",
      institution: "Error Makes Clever Academy",
      duration: "2025",
      description:
        "Hands-on experience building responsive and dynamic web apps.",
      align: "left",
    },
    {
      title: "Bachelor of Mathematics",
      institution: "Dr Zakir Husain College",
      duration: "2020-2023",
      description:
        "Studied core mathematical concepts and their applications in computing.",
      align: "right",
    },
  ];

  return (
    <section id="education" className="education-section">
      <h2 className="section-title text-center text-light">Education</h2>
      <div className="timeline">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className={`timeline-item ${edu.align === "right" ? "right" : "left"}`}
            data-aos={edu.align === "right" ? "fade-left" : "fade-right"}
          >
            <div className="timeline-content">
              <h4>{edu.title}</h4>
              <h5 className="institution">{edu.institution}</h5>
              <span className="duration">{edu.duration}</span>
              <p>{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
