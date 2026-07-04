import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

function Hero() {
    return (
        <section id="home" className="py-5 w-100 bg-light">
            <Container>
                <Row className="align-items-center">

                    {/* LEFT CONTENT */}
                    <Col md={6} className="text-center text-md-start">
                        <h1 className="fw-bold">
                            Hi, I'm <span className="text-primary">Pratik Rao</span>
                        </h1>

                        <h4 className="text-muted mt-3">
                            Generative AI Developer | Full Stack Developer
                        </h4>

                        <p className="mt-3">
                            I build scalable full-stack web applications using React, Django,
                            and REST APIs. Passionate about backend systems, data-driven apps,
                            and AI-powered tools.
                        </p>

                        <div className="mt-4">
                            <Button
                                variant="primary"
                                className="me-2 mb-2"
                                href="/resume.pdf"
                                target="_blank"
                            >
                                Download Resume
                            </Button>

                            <Button
                                variant="dark"
                                className="me-2 mb-2"
                                href="https://github.com/pratikraogithub"
                                target="_blank"
                            >
                                GitHub
                            </Button>

                            <Button
                                variant="outline-primary"
                                className="mb-2"
                                href="https://linkedin.com/in/pratik-rao-771656228"
                                target="_blank"
                            >
                                LinkedIn
                            </Button>
                        </div>
                    </Col>

                    {/* RIGHT IMAGE */}
                    <Col md={6} className="text-center mt-4 mt-md-0">
                        <Image
                            src="/images/profile.png"
                            roundedCircle
                            fluid
                            style={{
                                width: "280px",
                                height: "280px",
                                objectFit: "cover",
                                border: "4px solid #0d6efd",
                            }}
                        />
                    </Col>

                </Row>
            </Container>
        </section>
    );
}

export default Hero;