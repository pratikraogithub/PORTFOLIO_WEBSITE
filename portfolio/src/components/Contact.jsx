import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Contact.css";

const MotionCard = motion(Card);

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        company: "", // honeypot field — real users never see or fill this
    });

    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Honeypot check — bots fill every field, humans never see this one
        if (formData.company) {
            return;
        }

        setLoading(true);
        setStatus(null);

        try {
            await emailjs.send(
                "service_pnst9mp",
                "template_cxesk2a",
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                },
                "mpnhC2iStga1d0jFb"
            );

            setStatus("success");
            setFormData({ name: "", email: "", message: "", company: "" });

        } catch (error) {
            setStatus("error");
        }

        setLoading(false);
    };

    return (
        <section id="contact" className="contact-section w-100">
            <Container>
                <div className="section-heading-wrap">
                    <h2 className="section-title">Contact Me</h2>
                    <div className="section-divider" />
                    <p className="section-subtitle">
                        Have an opportunity or a question? I'd love to hear from you.
                    </p>
                </div>

                <Row className="justify-content-center g-4 mt-3">

                    {/* CONTACT INFO */}
                    <Col md={5} lg={4}>
                        <MotionCard
                            className="contact-info-card h-100"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Card.Body>
                                <h5 className="contact-info-title">Let's Connect</h5>
                                <p className="contact-info-text">
                                    I'm currently open to Python / AI developer roles and
                                    interesting freelance projects. Reach out any time.
                                </p>

                                <div className="contact-info-item">
                                    <div className="contact-info-icon">
                                        <FaEnvelope />
                                    </div>
                                    <div>
                                        <small>Email</small>
                                        <p>pratikrao11082002@gmail.com</p>
                                    </div>
                                </div>

                                <div className="contact-info-item">
                                    <div className="contact-info-icon">
                                        <FaMapMarkerAlt />
                                    </div>
                                    <div>
                                        <small>Location</small>
                                        <p>Pune, Maharashtra, India</p>
                                    </div>
                                </div>

                                <div className="contact-social-row">
                                    <a
                                        href="https://github.com/pratikraogithub"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-social-icon"
                                    >
                                        <FaGithub />
                                    </a>

                                    <a
                                        href="https://linkedin.com/in/pratik-rao-771656228"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-social-icon"
                                    >
                                        <FaLinkedin />
                                    </a>
                                </div>
                            </Card.Body>
                        </MotionCard>
                    </Col>

                    {/* FORM */}
                    <Col md={7} lg={6}>
                        <MotionCard
                            className="contact-form-card h-100"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                        >
                            <Card.Body>
                                {status === "success" && (
                                    <Alert variant="success">
                                        Message sent successfully! I'll get back to you soon.
                                    </Alert>
                                )}

                                {status === "error" && (
                                    <Alert variant="danger">
                                        Something went wrong. Please try again later.
                                    </Alert>
                                )}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3 form-floating-custom">
                                        <Form.Control
                                            type="text"
                                            placeholder="Your Name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="contact-input"
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3 form-floating-custom">
                                        <Form.Control
                                            type="email"
                                            placeholder="Your Email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="contact-input"
                                            required
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3 form-floating-custom">
                                        <Form.Control
                                            as="textarea"
                                            rows={5}
                                            placeholder="Your Message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="contact-input"
                                            required
                                        />
                                    </Form.Group>

                                    {/* Honeypot — hidden from real users via CSS, bots fill it anyway */}
                                    <Form.Group className="honeypot-field" aria-hidden="true">
                                        <Form.Control
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            tabIndex="-1"
                                            autoComplete="off"
                                        />
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        className="btn-contact-submit w-100"
                                        disabled={loading}
                                    >
                                        {loading ? "Sending Message..." : "Send Message"}
                                    </Button>
                                </Form>
                            </Card.Body>
                        </MotionCard>
                    </Col>

                </Row>
            </Container>
        </section>
    );
}

export default Contact;