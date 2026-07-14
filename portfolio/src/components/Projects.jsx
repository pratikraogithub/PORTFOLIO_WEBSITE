import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { projects } from "../data/projects";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaStar } from "react-icons/fa";
import "../styles/Projects.css";

const MotionCol = motion(Col);

function Projects() {
    return (
        <section id="projects" className="projects-section w-100">
            <Container>
                <div className="section-heading-wrap">
                    <h2 className="section-title">Projects</h2>
                    <div className="section-divider" />
                    <p className="section-subtitle">
                        A selection of things I've built — from backend APIs to full AI-powered applications.
                    </p>
                </div>

                <Row className="g-4 mt-2">
                    {projects.map((project, index) => (
                        <MotionCol
                            lg={4}
                            md={6}
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.15,
                            }}
                        >
                            <Card
                                className={`project-card h-100 ${project.featured ? "project-card-featured" : ""
                                    }`}
                            >
                                {project.featured && (
                                    <div className="featured-ribbon">
                                        <FaStar className="me-1" />
                                        Featured
                                    </div>
                                )}

                                {/* IMAGE */}
                                <div className="project-image-wrap">
                                    <Card.Img
                                        variant="top"
                                        src={project.image}
                                        className="project-image"
                                    />
                                    <div className="project-image-overlay">
                                        <Button
                                            className="btn-project btn-project-outline"
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaExternalLinkAlt className="me-2" />
                                            View Live
                                        </Button>
                                    </div>
                                </div>

                                <Card.Body className="d-flex flex-column">
                                    {/* TITLE */}
                                    <Card.Title className="project-title">
                                        {project.title}
                                    </Card.Title>

                                    {/* DESCRIPTION */}
                                    <Card.Text className="text-muted project-description">
                                        {project.description}
                                    </Card.Text>

                                    {/* TECH STACK */}
                                    <div className="mb-3 project-tech-wrap">
                                        {project.tech.map((tech, techIndex) => (
                                            <Badge className="project-tech-badge" key={techIndex}>
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>

                                    {/* BUTTONS */}
                                    <div className="mt-auto d-flex gap-2">
                                        <Button
                                            className="btn-project btn-project-dark"
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaGithub className="me-2" />
                                            Code
                                        </Button>

                                        <Button
                                            className="btn-project btn-project-primary"
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaExternalLinkAlt className="me-2" />
                                            Live
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </MotionCol>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default Projects;