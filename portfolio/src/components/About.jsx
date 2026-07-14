import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import { motion } from "framer-motion";
import {
    FaUserAstronaut,
    FaRocket,
    FaCheckCircle,
    FaRobot,
    FaServer,
    FaReact,
    FaDatabase,
    FaBrain,
} from "react-icons/fa";
import "../styles/About.css";

const MotionCol = motion(Col);

const SKILL_BADGES = [
    { icon: <FaRobot />, label: "AI Applications (LangChain, LangGraph)" },
    { icon: <FaServer />, label: "Django & REST APIs" },
    { icon: <FaReact />, label: "React Frontend Development" },
    { icon: <FaDatabase />, label: "Databases (PostgreSQL, MySQL)" },
    { icon: <FaBrain />, label: "Machine Learning Basics" },
];

const FOCUS_AREAS = [
    "Building scalable backend systems",
    "Developing AI-powered applications",
    "Creating full-stack web apps",
    "Working with APIs & databases",
];

function About() {
    return (
        <section id="about" className="about-section">
            <Container>
                <div className="section-heading-wrap">
                    <h2 className="section-title">About Me</h2>
                    <div className="section-divider" />
                </div>

                <Row className="align-items-stretch g-4 mt-4">

                    {/* LEFT SIDE - STORY */}
                    <MotionCol
                        md={6}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Card className="about-card h-100">
                            <Card.Body>
                                <div className="about-card-icon">
                                    <FaUserAstronaut />
                                </div>
                                <h4 className="about-card-title">Who I Am</h4>

                                <p className="text-muted">
                                    I'm a Computer Engineering graduate and Full Stack Developer
                                    specializing in Python, Django, React, and REST APIs. I enjoy
                                    building scalable web applications and AI-powered solutions
                                    that solve real-world problems.
                                </p>

                                <p className="text-muted mb-0">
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
                        <Card className="about-card h-100">
                            <Card.Body>
                                <div className="about-card-icon about-card-icon-alt">
                                    <FaRocket />
                                </div>
                                <h4 className="about-card-title">What I Do</h4>

                                <div className="mb-3 skill-badge-group">
                                    {SKILL_BADGES.map(({ icon, label }) => (
                                        <Badge key={label} className="skill-badge">
                                            <span className="skill-badge-icon">{icon}</span>
                                            {label}
                                        </Badge>
                                    ))}
                                </div>

                                <hr className="about-hr" />

                                <h5 className="focus-title">Focus Areas</h5>

                                <ul className="list-unstyled focus-list">
                                    {FOCUS_AREAS.map((item) => (
                                        <li key={item}>
                                            <FaCheckCircle className="focus-check" />
                                            {item}
                                        </li>
                                    ))}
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