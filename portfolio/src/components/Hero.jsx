import React from "react";
import { Container, Row, Col, Button, Image } from "react-bootstrap";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import "../styles/Hero.css";
import { motion } from "framer-motion";

const MotionCol = motion(Col);

function Hero() {
    return (
        <section id="home" className="hero-section w-100">
            {/* Decorative background shapes */}
            <div className="hero-blob hero-blob-1" />
            <div className="hero-blob hero-blob-2" />

            <Container className="position-relative">
                <Row className="align-items-center">

                    {/* LEFT CONTENT */}
                    <MotionCol
                        md={6}
                        className="text-center text-md-start"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="welcome-badge">
                            👋 Welcome to my Portfolio
                        </div>

                        <h1 className="hero-heading mt-3">
                            Hi, I'm <span className="text-gradient">Pratik Rao</span>
                        </h1>

                        <TypeAnimation
                            sequence={[
                                "Generative AI Developer",
                                1500,
                                "Full Stack Developer",
                                1500,
                                "Python Developer",
                                1500,
                            ]}
                            wrapper="h4"
                            speed={50}
                            repeat={Infinity}
                            className="hero-role mt-3"
                        />

                        <p className="hero-description">
                            Computer Engineering graduate passionate about building scalable web
                            applications and AI-powered solutions. I specialize in Python,
                            Django, React, REST APIs, and Generative AI to create modern,
                            user-friendly applications.
                        </p>

                        <div className="mt-4 hero-cta-group">
                            <Button
                                className="btn-hero btn-hero-primary me-2 mb-2"
                                href="/resume.pdf"
                                target="_blank"
                            >
                                <FaDownload className="me-2" />
                                Resume
                            </Button>

                            <Button
                                className="btn-hero btn-hero-dark me-2 mb-2"
                                href="https://github.com/pratikraogithub"
                                target="_blank"
                            >
                                <FaGithub className="me-2" />
                                GitHub
                            </Button>

                            <Button
                                className="btn-hero btn-hero-outline mb-2"
                                href="https://linkedin.com/in/pratik-rao-771656228"
                                target="_blank"
                            >
                                <FaLinkedin className="me-2" />
                                LinkedIn
                            </Button>
                        </div>

                        <Row className="mt-5 hero-stats g-0">
                            <Col xs={4} className="hero-stat">
                                <h3>5+</h3>
                                <small>Projects</small>
                            </Col>

                            <Col xs={4} className="hero-stat hero-stat-divided">
                                <h3>15+</h3>
                                <small>Technologies</small>
                            </Col>

                            <Col xs={4} className="hero-stat">
                                <h3>1+</h3>
                                <small>Years Learning</small>
                            </Col>
                        </Row>
                    </MotionCol>


                    {/* RIGHT IMAGE */}
                    <MotionCol
                        md={6}
                        className="text-center mt-5 mt-md-0"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <motion.div
                            className="profile-image-wrapper"
                            animate={{ y: [0, -14, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <div className="profile-ring" />
                            <Image
                                src="/public/Portfolio profile.png"
                                roundedCircle
                                fluid
                                className="profile-image"
                            />
                        </motion.div>
                    </MotionCol>

                </Row>
            </Container>
        </section>
    );
}

export default Hero;