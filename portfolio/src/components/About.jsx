import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import { motion } from "framer-motion";

const MotionCol = motion(Col);

function About() {
    return (
        <section id="about" className="py-5 bg-white">
            <Container>

                <h2 className="text-center mb-5 fw-bold">
                    About Me
                </h2>

                <Row className="align-items-center g-4">

                    {/* LEFT SIDE - STORY */}
                    <MotionCol
                        md={6}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Card className="border-0 shadow-sm p-3">
                            <Card.Body>
                                <h4 className="mb-3">👨‍💻 Who I Am</h4>

                                <p className="text-muted">
                                    I'm a Computer Engineering graduate and Full Stack Developer
                                    specializing in Python, Django, React, and REST APIs. I enjoy
                                    building scalable web applications and AI-powered solutions
                                    that solve real-world problems.
                                </p>

                                <p className="text-muted">
                                    I have worked on projects like an Inventory Management System,
                                    AI-powered Personal Finance Tracker, E-Commerce platform, and
                                    AI PDF Chatbot, which helped me strengthen my backend and AI skills.
                                </p>
                            </Card.Body>
                        </Card>
                    </MotionCol>

                    {/* RIGHT SIDE - SKILLS */}
                    <MotionCol
                        md={6}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Card className="border-0 shadow-sm p-3">
                            <Card.Body>

                                <h4 className="mb-3">🚀 What I Do</h4>

                                <div className="mb-3">
                                    <Badge bg="primary" className="me-2 mb-2 p-2">
                                        AI Applications (LangChain, LangGraph)
                                    </Badge>
                                    <Badge bg="primary" className="me-2 mb-2 p-2">
                                        Django & REST APIs
                                    </Badge>
                                    <Badge bg="primary" className="me-2 mb-2 p-2">
                                        React Frontend Development
                                    </Badge>
                                    <Badge bg="primary" className="me-2 mb-2 p-2">
                                        Databases (PostgreSQL, MySQL)
                                    </Badge>
                                    <Badge bg="primary" className="me-2 mb-2 p-2">
                                        Machine Learning Basics
                                    </Badge>
                                </div>

                                <hr />

                                <h5 className="mt-3">💡 Focus Areas</h5>

                                <ul className="list-unstyled text-muted">
                                    <li>✔ Building scalable backend systems</li>
                                    <li>✔ Developing AI-powered applications</li>
                                    <li>✔ Creating full-stack web apps</li>
                                    <li>✔ Working with APIs & databases</li>
                                </ul>

                            </Card.Body>
                        </Card>
                    </MotionCol>

                </Row>
            </Container>
        </section>
    );
}

export default About;