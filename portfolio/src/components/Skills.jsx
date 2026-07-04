import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import {
    FaPython,
    FaReact,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaGithub,
    FaDocker
} from "react-icons/fa";

import {
    FaServer,
    FaLaptopCode,
    FaDatabase,
    FaBrain,
    FaWrench
} from "react-icons/fa6";

import {
    SiDjango,
    SiFlask,
    SiFastapi,
    SiJavascript,
    SiBootstrap,
    SiPostgresql,
    SiMysql,
    SiSqlite,
    SiLangchain,
    SiPandas,
    SiNumpy,
    SiScikitlearn,
    SiRedis,
    SiPostman,
} from "react-icons/si";

import { VscCode } from "react-icons/vsc";

import "../styles/Skills.css";

function Skills() {
    const skillCategories = [
        {
            title: "Backend Development",
            icon: <FaServer className="me-2 text-primary" />,
            skills: [
                { name: "Python", icon: <FaPython /> },
                { name: "Django", icon: <SiDjango /> },
                { name: "Django REST Framework", icon: <SiDjango /> },
                { name: "Flask", icon: <SiFlask /> },
                { name: "FastAPI", icon: <SiFastapi /> },
            ],
        },
        {
            title: "Frontend Development",
            icon: <FaLaptopCode className="me-2 text-primary" />,
            skills: [
                { name: "React", icon: <FaReact /> },
                { name: "JavaScript", icon: <SiJavascript /> },
                { name: "HTML5", icon: <FaHtml5 /> },
                { name: "CSS3", icon: <FaCss3Alt /> },
                { name: "Bootstrap", icon: <SiBootstrap /> },
            ],
        },
        {
            title: "Databases",
            icon: <FaDatabase className="me-2 text-primary" />,
            skills: [
                { name: "PostgreSQL", icon: <SiPostgresql /> },
                { name: "MySQL", icon: <SiMysql /> },
                { name: "SQLite", icon: <SiSqlite /> },
            ],
        },
        {
            title: "AI / Machine Learning",
            icon: <FaBrain className="me-2 text-primary" />,
            skills: [
                { name: "LangChain", icon: <SiLangchain /> },
                { name: "LangGraph", icon: <SiLangchain /> },
                { name: "RAG", icon: <FaBrain /> },
                { name: "ChromaDB", icon: <FaDatabase /> },
                { name: "Vector Stores", icon: <FaDatabase /> },
                { name: "Pandas", icon: <SiPandas /> },
                { name: "NumPy", icon: <SiNumpy /> },
                { name: "Scikit-learn", icon: <SiScikitlearn /> },
            ],
        },
        {
            title: "Tools & Technologies",
            icon: <FaWrench className="me-2 text-primary" />,
            skills: [
                { name: "Git", icon: <FaGitAlt /> },
                { name: "GitHub", icon: <FaGithub /> },
                { name: "Docker", icon: <FaDocker /> },
                { name: "Redis", icon: <SiRedis /> },
                { name: "Postman", icon: <SiPostman /> },
                { name: "VS Code", icon: <VscCode /> },
            ],
        },
    ];

    // Technologies you want to highlight
    const coreSkills = ["React", "Python", "Django", "Django REST Framework"];

    return (
        <section id="skills" className="py-5 bg-light w-100">
            <Container>
                <h2 className="text-center fw-bold mb-2">Technical Skills</h2>

                <p className="text-center text-muted mb-5">
                    Technologies and tools I use to build scalable web applications and AI-powered solutions.
                </p>

                <Row className="g-4">
                    {skillCategories.map((category, index) => (
                        <Col md={6} lg={4} key={index}>
                            <Card className="h-100 shadow-sm border-0 skill-card">
                                <Card.Body>
                                    <Card.Title className="fw-semibold mb-3">
                                        {category.icon}
                                        {category.title}
                                    </Card.Title>

                                    <div>
                                        {category.skills.map((skill, skillIndex) => (
                                            <Badge
                                                key={skillIndex}
                                                bg={coreSkills.includes(skill.name) ? "primary" : "secondary"}
                                                className="me-2 mb-2 px-3 py-2 d-inline-flex align-items-center gap-2"
                                            >
                                                {skill.icon}
                                                {skill.name}
                                            </Badge>
                                        ))}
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

export default Skills;