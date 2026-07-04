import React, { useState } from "react";
import { Container, Form, Button, Alert, Card } from "react-bootstrap";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const MotionCard = motion(Card);

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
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
            setFormData({ name: "", email: "", message: "" });

        } catch (error) {
            setStatus("error");
        }

        setLoading(false);
    };

    return (
        <section id="contact" className="py-5 bg-light w-100">
            <Container>

                <h2 className="text-center fw-bold mb-5">
                    Contact Me
                </h2>

                <div className="d-flex justify-content-center">

                    <MotionCard
                        className="shadow-sm border-0 p-4 w-100"
                        style={{ maxWidth: "600px", borderRadius: "12px" }}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >

                        {status === "success" && (
                            <Alert variant="success">
                                Message sent successfully! I’ll get back to you soon.
                            </Alert>
                        )}

                        {status === "error" && (
                            <Alert variant="danger">
                                Something went wrong. Please try again later.
                            </Alert>
                        )}

                        <Form onSubmit={handleSubmit}>

                            <Form.Group className="mb-3">
                                <Form.Control
                                    type="text"
                                    placeholder="Your Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Control
                                    type="email"
                                    placeholder="Your Email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Control
                                    as="textarea"
                                    rows={5}
                                    placeholder="Your Message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-100"
                                disabled={loading}
                            >
                                {loading ? "Sending Message..." : "Send Message"}
                            </Button>

                        </Form>

                    </MotionCard>

                </div>
            </Container>
        </section>
    );
}

export default Contact;