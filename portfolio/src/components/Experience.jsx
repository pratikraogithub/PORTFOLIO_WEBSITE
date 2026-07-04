import React from "react";
import { Container, Card } from "react-bootstrap";

function Experience() {
    const experiences = [
        {
            title: "Software Developer Intern",
            company: "Manasvi Tech Solutions Nashik",
            duration: "June 2024 - May 2025",
            description:
                "Developed scalable backend services and REST APIs using Python and Django. Worked with relational databases for efficient backend data handling. Collaborated with frontend developers for seamless API integration. Wrote reusable and maintainable backend code following software engineering best practices. Debugged and optimized backend systems to improve application performance. Used Git for collaborative development workflows.",
        },
        {
            title: "Full Stack Developer Intern",
            company: "Yellow Matrix PVT LTD",
            duration: "Feb 2026 - April 2026",
            description:
                "Developed backend APIs and application features for a real-time vehicle tracking platform.	Designed and implemented responsive UI screens for mobile application features. Participated in debugging, testing, and backend optimization activities. Improved API communication efficiency and backend workflows.",
        },

    ];

    return (
        <section id="experience" className="py-5 bg-light w-100">
            <Container>
                <h2 className="text-center mb-5">Experience</h2>

                {experiences.map((exp, index) => (
                    <Card className="mb-4 shadow-sm" key={index}>
                        <Card.Body>
                            <div className="d-flex justify-content-between flex-wrap">
                                <div>
                                    <h5>{exp.title}</h5>
                                    <p className="mb-1 text-muted">{exp.company}</p>
                                </div>

                                <div>
                                    <small>{exp.duration}</small>
                                </div>
                            </div>

                            <p className="mt-3 mb-0">
                                {exp.description}
                            </p>
                        </Card.Body>
                    </Card>
                ))}
            </Container>
        </section>
    );
}

export default Experience;