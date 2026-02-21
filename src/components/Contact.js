import React, { useRef } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";   // ✅ import toast
import "react-toastify/dist/ReactToastify.css";           // ✅ import CSS
import "../Cantact.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_az30lmg",    // your service ID
        "template_dwp5z25",   // your template ID
        form.current,
        "rQ715sdlpk2f9mMFL"   // your public key
      )
      .then(
        () => {
          toast.success("✅ Message Sent Successfully!", {
            position: "top-center",
            autoClose: 3000,
          });
          e.target.reset(); // clear form after success
        },
        (error) => {
          toast.error("❌ Failed to Send: " + error.text, {
            position: "top-center",
            autoClose: 3000,
          });
        }
      );
  };

  return (
    <section id="contact" className="py-5">
      <Container>
        <h2 className="text-center mb-5 text-light fw-bold section-title">
          Get In Touch
        </h2>

        <Row className="justify-content-center">
          {/* Contact Information */}
          <Col lg={5} className="mb-5 mb-lg-0">
            <div className="contact-info">
              <h3 className="text-light mb-4">Let's work together!</h3>
              <p className="text-light mb-4" style={{ opacity: 0.9 }}>
                I'm always open to discussing new opportunities and
                interesting projects.
              </p>
              <div className="contact-details">
                <div className="contact-item d-flex align-items-center mb-3">
                  <div className="contact-icon me-3">
                    <FaEnvelope size={20} className="text-primary" />
                  </div>
                  <div>
                    <span className="text-light">
                      pragatheswar2003@gmail.com
                    </span>
                  </div>
                </div>
                <div className="contact-item d-flex align-items-center mb-3">
                  <div className="contact-icon me-3">
                    <FaPhone size={20} className="text-primary" />
                  </div>
                  <div>
                    <span className="text-light">+91 98765 43210</span>
                  </div>
                </div>
                <div className="contact-item d-flex align-items-center mb-3">
                  <div className="contact-icon me-3">
                    <FaMapMarkerAlt size={20} className="text-primary" />
                  </div>
                  <div>
                    <span className="text-light">Chennai, India</span>
                  </div>
                </div>
              </div>
            </div>
          </Col>

          {/* Contact Form */}
          <Col lg={7}>
            <Card className="contact-form-card">
              <Card.Body className="p-4">
                <Form ref={form} onSubmit={sendEmail}>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label className="text-light">Your Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="from_name"
                          placeholder="Enter your name"
                          className="form-control-custom"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Form.Group>
                        <Form.Label className="text-light">Your Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="from_email"
                          placeholder="Enter your email"
                          className="form-control-custom"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-4">
                    <Form.Label className="text-light">Your Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="message"
                      rows={5}
                      placeholder="Type your message here..."
                      className="form-control-custom"
                      required
                    />
                  </Form.Group>

                  <Button variant="primary" size="lg" className="w-100" type="submit">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* ✅ Toast Container */}
      <ToastContainer />
    </section>
  );
};

export default Contact;
