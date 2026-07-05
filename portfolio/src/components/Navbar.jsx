import React, { useEffect, useState } from "react";
import { Container, Nav, Navbar as BsNavbar } from "react-bootstrap";
import "../styles/Navbar.css";


function Navbar() {

    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((e) => e.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
                if (visible.length > 0) {
                    setActiveSection(visible[0].target.id);
                }
            },
            { threshold: [0.2, 0.4, 0.6] } // multiple thresholds = smoother tracking
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth",
        });
    };

    return (
        <BsNavbar
            bg="dark"
            variant="dark"
            expand="lg"
            sticky="top"
            className="w-100 shadow-sm"
        >
            <Container fluid>

                {/* BRAND */}
                <BsNavbar.Brand
                    onClick={() => scrollToSection("home")}
                    style={{ cursor: "pointer" }}
                >
                    Portfolio For Pratik Rao
                </BsNavbar.Brand>

                <BsNavbar.Toggle />

                <BsNavbar.Collapse>
                    <Nav className="ms-auto">

                        <Nav.Link
                            onClick={() => scrollToSection("home")}
                            className={activeSection === "home" ? "active-link" : ""}
                        >
                            Home
                        </Nav.Link>

                        <Nav.Link
                            onClick={() => scrollToSection("about")}
                            className={activeSection === "about" ? "active-link" : ""}
                        >
                            About
                        </Nav.Link>

                        <Nav.Link
                            onClick={() => scrollToSection("skills")}
                            className={activeSection === "skills" ? "active-link" : ""}
                        >
                            Skills
                        </Nav.Link>

                        <Nav.Link
                            onClick={() => scrollToSection("projects")}
                            className={activeSection === "projects" ? "active-link" : ""}
                        >
                            Projects
                        </Nav.Link>

                        <Nav.Link
                            onClick={() => scrollToSection("experience")}
                            className={activeSection === "experience" ? "active-link" : ""}
                        >
                            Experience
                        </Nav.Link>

                        <Nav.Link
                            onClick={() => scrollToSection("contact")}
                            className={activeSection === "contact" ? "active-link" : ""}
                        >
                            Contact
                        </Nav.Link>

                    </Nav>
                </BsNavbar.Collapse>

            </Container>
        </BsNavbar>
    );
}

export default Navbar;