import React, { useEffect, useState } from "react";
import { Container, Nav, Navbar as BsNavbar } from "react-bootstrap";
import "../styles/Navbar.css";

const NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
];

function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [expanded, setExpanded] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Active section tracking — fixed to use a centered "detection line"
    // instead of comparing intersection ratios, which was misfiring
    // whenever two sections were partially visible at once.
    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                threshold: 0,
                rootMargin: "-45% 0px -45% 0px", // thin horizontal band at viewport center
            }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    // Navbar background changes after scrolling past hero
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        setExpanded(false); // auto-close mobile menu after navigating
    };

    return (
        <BsNavbar
            expand="lg"
            sticky="top"
            expanded={expanded}
            onToggle={setExpanded}
            className={`custom-navbar ${scrolled ? "navbar-scrolled" : ""}`}
        >
            <Container fluid className="px-3 px-lg-4">
                <BsNavbar.Brand
                    onClick={() => scrollToSection("home")}
                    className="brand-text"
                    role="button"
                >
                    Pratik Rao
                </BsNavbar.Brand>

                <BsNavbar.Toggle aria-controls="main-navbar-nav" />

                <BsNavbar.Collapse id="main-navbar-nav">
                    <Nav className="ms-auto align-items-lg-center">
                        {NAV_ITEMS.map(({ id, label }) => (
                            <Nav.Link
                                key={id}
                                href={`#${id}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(id);
                                }}
                                aria-current={activeSection === id ? "page" : undefined}
                                className={`nav-item-custom ${activeSection === id ? "active-link" : ""
                                    }`}
                            >
                                {label}
                            </Nav.Link>
                        ))}
                    </Nav>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
}

export default Navbar;