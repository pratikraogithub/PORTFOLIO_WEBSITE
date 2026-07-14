import React from "react";
import { Container, Card, Badge } from "react-bootstrap";
import { motion } from "framer-motion";
import "../styles/Experience.css";

const MotionCard = motion(Card);

function Experience() {
    const experiences = [
        {
            title: "Full Stack Developer Intern",
            company: "Yellow Matrix Pvt Ltd",
            duration: "Feb 2026 - Apr 2026",
            points: [
                "Developed backend APIs for real-time vehicle tracking system",
                "Built responsive UI screens for mobile application",
                "Improved API performance and backend workflow efficiency",
                "Worked on debugging, testing, and optimization"
            ],
            tech: ["React", "Django", "REST API"]
        },
        {
            title: "Software Developer Intern",
            company: "Manasvi Tech Solutions, Nashik",
            duration: "Jun 2024 - May 2025",
            points: [
                "Built scalable REST APIs using Django",
                "Worked with relational databases for efficient data handling",
                "Collaborated with frontend developers for API integration",
                "Followed clean code and reusable architecture principles",
                "Optimized backend performance and fixed production issues"
            ],
            tech: ["Python", "Django", "SQL", "Kotlin", "XML", "Git"]
        },
    ];

    return (
        <section id="experience" className="experience-section w-100">
            <Container>
                <div className="section-heading-wrap">
                    <h2 className="section-title">Experience</h2>
                    <div className="section-divider" />
                </div>

                <div className="timeline mt-5">
                    {experiences.map((exp, index) => (
                        <div className="timeline-item" key={index}>
                            <div className="timeline-marker">
                                <div className="timeline-dot" />
                                {index !== experiences.length - 1 && (
                                    <div className="timeline-line" />
                                )}
                            </div>

                            <MotionCard
                                className="timeline-card"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                            >
                                <Card.Body>
                                    {/* HEADER */}
                                    <div className="timeline-header">
                                        <div>
                                            <h5 className="timeline-title">{exp.title}</h5>
                                            <p className="timeline-company">{exp.company}</p>
                                        </div>

                                        <span className="timeline-duration">{exp.duration}</span>
                                    </div>

                                    {/* BULLETS */}
                                    <ul className="timeline-points">
                                        {exp.points.map((point, i) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>

                                    {/* TECH STACK */}
                                    <div className="timeline-tech-wrap">
                                        {exp.tech.map((t, i) => (
                                            <Badge key={i} className="timeline-tech-badge">
                                                {t}
                                            </Badge>
                                        ))}
                                    </div>
                                </Card.Body>
                            </MotionCard>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Experience;