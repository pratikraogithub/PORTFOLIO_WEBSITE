import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
    return (
        <footer className="bg-dark text-light py-4 w-100">
            <Container className="text-center">
                <p className="mb-1">
                    © 2026 Pratik Rao
                </p>

                <p className="mb-0">
                    React • Django • Python
                </p>
            </Container>
        </footer>
    );
}

export default Footer;