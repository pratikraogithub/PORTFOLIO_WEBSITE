import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function About() {
    return (
        <section id="about" className="py-5 bg-white">
            <Container>
                <h2 className="text-center mb-4">About Me</h2>
                <Row>
                    <Col md={6}>
                        <p>

                            I'm a Computer Engineering graduate and Full Stack Developer specializing in Python, Django, and REST APIs. I enjoy building scalable web applications, solving real-world problems, and continuously learning new technologies. My experience includes developing full-stack projects such as an Inventory Management System, Ai-powered Personal Finance Tracker, E-Commerce Website, and AI PDF Chatbot. I am passionate about software development, backend engineering, and AI-driven solutions.

                        </p>
                    </Col>
                    <Col md={6}>
                        <h5>Key Areas</h5>
                        <ul>
                            <li>⚡ LangChain, LangGraph & AI Applications</li>
                            <li>⚡ Django, Django REST Framework, Flask, FastAPI, ReactJs</li>
                            <li>⚡ Python & REST API Development</li>
                            <li>⚡ SQL, PostgreSQL & Database Design</li>
                            <li>⚡ Data Science & Machine Learning</li>
                        </ul>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

export default About;
