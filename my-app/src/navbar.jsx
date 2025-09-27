import React, { useState } from "react";
import "./navbar.css";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const scrollToSection = (id) => {
        const section = document.getElementById(id);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false); // close menu after click on mobile
        }
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                {/* Hamburger Button */}
                <div
                    className={`hamburger ${isOpen ? "active" : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                {/* Nav Links */}
                <ul className={`nav-links ${isOpen ? "open" : ""}`}>
                    <li>
                        <a onClick={() => scrollToSection("home-section")}>Home</a>
                    </li>
                    <li>
                        <a onClick={() => scrollToSection("about-section")}>About</a>
                    </li>
                    <li>
                        <a onClick={() => scrollToSection("how-it-works")}>How It Works</a>
                    </li>
                    <li>
                        <a onClick={() => scrollToSection("products-section")}>Products</a>
                    </li>
                    <li>
                        <a onClick={() => scrollToSection("how-to-buy")}>How to Buy</a>
                    </li>
                    <li>
                        <a onClick={() => scrollToSection("mail-section")}>Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
