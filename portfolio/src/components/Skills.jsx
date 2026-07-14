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
            icon: <FaServer />,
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
            icon: <FaLaptopCode />,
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
            icon: <FaDatabase />,
            skills: [
                { name: "PostgreSQL", icon: <SiPostgresql /> },
                { name: "MySQL", icon: <SiMysql /> },
                { name: "SQLite", icon: <SiSqlite /> },
            ],
        },
        {
            title: "AI / Machine Learning",
            icon: <FaBrain />,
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
            icon: <FaWrench />,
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
        <section id="skills" className="skills-section w-100">
            <Container>
                <div className="section-heading-wrap">
                    <h2 className="section-title">Technical Skills</h2>
                    <div className="section-divider" />
                    <p className="section-subtitle">
                        Technologies and tools I use to build scalable web applications and AI-powered solutions.
                    </p>
                </div>

                <Row className="g-4 mt-2">
                    {skillCategories.map((category, index) => (
                        <Col md={6} lg={4} key={index}>
                            <Card className="skill-card h-100">
                                <Card.Body>
                                    <div className="skill-card-header">
                                        <div className="skill-card-icon">{category.icon}</div>
                                        <Card.Title className="skill-card-title mb-0">
                                            {category.title}
                                        </Card.Title>
                                    </div>

                                    <div className="skill-badge-wrap">
                                        {category.skills.map((skill, skillIndex) => (
                                            <Badge
                                                key={skillIndex}
                                                className={`skill-tech-badge ${coreSkills.includes(skill.name) ? "core-skill" : ""
                                                    }`}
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