import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";

function Skills() {
    const skillCategories = [
        {
            title: "Backend",
            skills: ["Python", "Django", "Django REST Framework", "Flask", "FastAPI"],
        },
        {
            title: "Frontend",
            skills: ["React", "JavaScript", "HTML", "CSS", "Bootstrap"],
        },
        {
            title: "Database",
            skills: ["PostgreSQL", "SQLite", "MySQL"],
        },
        {
            title: "AI / ML",
            skills: ["Pandas", "NumPy", "Scikit-Learn", "LangChain", "LangGraph", "ChromaDB", "Vector Store", "Retrieval Augmented Generation(RAG)"],
        },
        {
            title: "Tools",
            skills: ["Git", "GitHub", "Postman", "VS Code", "Docker", "Redis"],
        },
    ];

    return (
        <section id="skills" className="py-5 bg-light w-100">
            <Container>
                <h2 className="text-center mb-5">Skills</h2>

                <Row>
                    {skillCategories.map((category, index) => (
                        <Col md={6} lg={4} key={index} className="mb-4">
                            <Card className="shadow-sm h-100">
                                <Card.Body>
                                    <Card.Title className="mb-3">
                                        {category.title}
                                    </Card.Title>

                                    {category.skills.map((skill, skillIndex) => (
                                        <Badge
                                            bg="primary"
                                            key={skillIndex}
                                            className="me-2 mb-2 p-2"
                                        >
                                            {skill}
                                        </Badge>
                                    ))}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default Skills;