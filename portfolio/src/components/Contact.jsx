import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";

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
            // 🔥 Later this will connect to Django API
            const response = await fetch("http://localhost:8000/api/contact/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                setFormData({ name: "", email: "", message: "" });
            } else {
                setStatus("error");
            }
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
                            Message sent successfully!
                        </Alert>
                    )}

                    {status === "error" && (
                        <Alert variant="danger">
                            Something went wrong. Try again.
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