import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { projects } from "../data/projects";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "../styles/Projects.css";

const MotionCol = motion(Col);

function Projects() {
    return (
        <section id="projects" className="py-5 bg-light w-100">
            <Container>

                <h2 className="text-center fw-bold mb-5">
                    Projects
                </h2>

                <Row className="g-4">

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
                            <Card className="h-100 shadow-sm border-0 project-card">

                                {/* IMAGE */}
                                <Card.Img
                                    variant="top"
                                    src={project.image}
                                    style={{
                                        height: "200px",
                                        objectFit: "cover",
                                    }}
                                />

                                <Card.Body className="d-flex flex-column">

                                    {/* TITLE */}
                                    <Card.Title className="fw-bold">
                                        {project.title}
                                    </Card.Title>

                                    {/* DESCRIPTION */}
                                    <Card.Text className="text-muted">
                                        {project.description}
                                    </Card.Text>

                                    {/* TECH STACK */}
                                    <div className="mb-3">
                                        {project.tech.map((tech, techIndex) => (
                                            <Badge
                                                bg="secondary"
                                                className="me-2 mb-2 px-2 py-1"
                                                key={techIndex}
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>

                                    {/* BUTTONS */}
                                    <div className="mt-auto d-flex gap-2">

                                        <Button
                                            variant="dark"
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FaGithub className="me-2" />
                                            Code
                                        </Button>

                                        <Button
                                            variant="primary"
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