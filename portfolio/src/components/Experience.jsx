import React from "react";
import { Container, Card, Badge } from "react-bootstrap";
import { motion } from "framer-motion";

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
        <section id="experience" className="py-5 bg-white w-100">
            <Container>

                <h2 className="text-center fw-bold mb-5">
                    Experience
                </h2>

                {experiences.map((exp, index) => (
                    <MotionCard
                        key={index}
                        className="mb-4 shadow-sm border-0 p-3"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                    >

                        <Card.Body>

                            {/* HEADER */}
                            <div className="d-flex justify-content-between flex-wrap mb-2">

                                <div>
                                    <h5 className="fw-bold mb-1">
                                        {exp.title}
                                    </h5>

                                    <p className="text-muted mb-0">
                                        {exp.company}
                                    </p>
                                </div>

                                <small className="text-muted">
                                    {exp.duration}
                                </small>

                            </div>

                            {/* BULLETS */}
                            <ul className="mt-3 text-muted">
                                {exp.points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>

                            {/* TECH STACK */}
                            <div className="mt-3">
                                {exp.tech.map((t, i) => (
                                    <Badge
                                        key={i}
                                        bg="secondary"
                                        className="me-2 mb-2 px-2 py-1"
                                    >
                                        {t}
                                    </Badge>
                                ))}
                            </div>

                        </Card.Body>
                    </MotionCard>
                ))}

            </Container>
        </section>
    );
}

export default Experience;