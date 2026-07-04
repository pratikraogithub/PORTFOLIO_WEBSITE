import React from "react";
import { Container, Nav, Navbar as BsNavbar } from "react-bootstrap";

function Navbar() {
    return (
        <BsNavbar bg="dark" variant="dark" expand="lg" sticky="top" className="w-100">
            <Container fluid>
                <BsNavbar.Brand href="#home">Portfolio For Pratik Rao</BsNavbar.Brand>
                <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BsNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link href="#about">About</Nav.Link>
                        <Nav.Link href="#skills">Skills</Nav.Link>
                        <Nav.Link href="#projects">Projects</Nav.Link>
                        <Nav.Link href="#experience">Experience</Nav.Link>
                        <Nav.Link href="#contact">Contact</Nav.Link>
                    </Nav>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
}

export default Navbar;
