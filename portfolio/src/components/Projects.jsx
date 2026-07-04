import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { projects } from "../data/projects";

function Projects() {
    return (
        <section id="projects" className="py-5 w-100">
            <Container>
                <h2 className="text-center mb-5">Projects</h2>

                <Row>
                    {projects.map((project, index) => (
                        <Col lg={4} md={6} className="mb-4" key={index}>
                            <Card className="h-100 shadow-sm">
                                <Card.Img
                                    variant="top"
                                    src={project.image}
                                    style={{ height: "200px", objectFit: "cover" }}
                                />

                                <Card.Body className="d-flex flex-column">
                                    <Card.Title>{project.title}</Card.Title>

                                    <Card.Text>
                                        {project.description}
                                    </Card.Text>

                                    <div className="mb-3">
                                        {project.tech.map((tech, techIndex) => (
                                            <Badge
                                                bg="secondary"
                                                className="me-2 mb-2"
                                                key={techIndex}
                                            >
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="mt-auto">
                                        <Button
                                            variant="dark"
                                            href={project.github}
                                            target="_blank"
                                            className="me-2"
                                        >
                                            GitHub
                                        </Button>

                                        <Button
                                            variant="primary"
                                            href={project.demo}
                                            target="_blank"
                                        >
                                            Demo
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default Projects;