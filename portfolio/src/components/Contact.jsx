import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import emailjs from "@emailjs/browser";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState(null); // success / error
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
                "service_pnst9mp", // service id emailjs
                "template_cxesk2a", // template key
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                },
                "mpnhC2iStga1d0jFb" //public key
            );

            setStatus("success");

            setFormData({
                name: "",
                email: "",
                message: "",
            });

        } catch (error) {
            setStatus("error");
        }

        setLoading(false);
    };

    return (
        <section id="contact" className="py-5 w-100 bg-light">
            <Container>
                <h2 className="text-center mb-4">Contact Me</h2>

                <Form
                    onSubmit={handleSubmit}
                    className="mx-auto"
                    style={{ maxWidth: "600px" }}
                >
                    {status === "success" && (
                        <Alert variant="success">
                            Thank you for reaching out! I'll get back to you as soon as possible.
                        </Alert>
                    )}

                    {status === "error" && (
                        <Alert variant="danger">
                            Unable to send your message. Please try again later or contact me directly via email.
                        </Alert>
                    )}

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
                        disabled={loading}
                        className="w-100"
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </Button>
                </Form>
            </Container>
        </section>
    );
}

export default Contact;