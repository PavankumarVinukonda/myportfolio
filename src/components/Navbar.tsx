"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="glass-nav" style={{
      background: scrolled ? "rgba(3, 0, 22, 0.85)" : "rgba(3, 0, 22, 0.45)",
      transition: "background 0.3s ease"
    }}>
      <div className="nav-container">
        <a href="#" className="nav-logo" onClick={closeMenu} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-purple) 100%)",
            color: "#030016",
            fontWeight: "900",
            fontSize: "1.2rem",
            boxShadow: "0 0 12px rgba(0, 242, 254, 0.4)"
          }}>
            P
          </div>
          <div>
            <span style={{ color: "#ffffff" }}>Pavan</span>
            <span style={{ color: "var(--accent-cyan)" }}>.dev</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="nav-links-wrapper">
          <nav>
            <ul className="nav-links">
              <li>
                <a href="#about" className="nav-link">About</a>
              </li>
              <li>
                <a href="#skills" className="nav-link">Skills</a>
              </li>
              <li>
                <a href="#services" className="nav-link">Services</a>
              </li>
              <li>
                <a href="#projects" className="nav-link">Projects</a>
              </li>
              <li>
                <a href="#experience" className="nav-link">Experience</a>
              </li>
            </ul>
          </nav>
          <a href="#contact" className="btn-primary" style={{ padding: "10px 20px", fontSize: "0.85rem" }}>
            Hire Me
          </a>
        </div>

        {/* Mobile menu button */}
        <button 
          onClick={toggleMobileMenu}
          aria-label="Toggle Menu"
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-primary)",
            cursor: "pointer",
            fontSize: "1.5rem",
            display: "none",
            alignItems: "center"
          }}
          className="mobile-toggle-btn"
        >
          {mobileMenuOpen ? (
            // Close icon
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            // Hamburger icon
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div style={{
          position: "fixed",
          top: "70px",
          left: 0,
          width: "100%",
          height: "calc(100vh - 70px)",
          background: "rgba(3, 0, 22, 0.98)",
          backdropFilter: "blur(20px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "40px",
          gap: "32px",
          zIndex: 99,
          borderTop: "1px solid var(--border-glass)"
        }}>
          <a href="#about" onClick={closeMenu} style={{ fontSize: "1.2rem", textDecoration: "none", color: "var(--text-secondary)" }}>About</a>
          <a href="#skills" onClick={closeMenu} style={{ fontSize: "1.2rem", textDecoration: "none", color: "var(--text-secondary)" }}>Skills</a>
          <a href="#services" onClick={closeMenu} style={{ fontSize: "1.2rem", textDecoration: "none", color: "var(--text-secondary)" }}>Services</a>
          <a href="#projects" onClick={closeMenu} style={{ fontSize: "1.2rem", textDecoration: "none", color: "var(--text-secondary)" }}>Projects</a>
          <a href="#experience" onClick={closeMenu} style={{ fontSize: "1.2rem", textDecoration: "none", color: "var(--text-secondary)" }}>Experience</a>
          <a href="#contact" onClick={closeMenu} className="btn-primary" style={{ marginTop: "20px", width: "80%" }}>
            Hire Me
          </a>
        </div>
      )}

      {/* Styles for mobile toggle */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .mobile-toggle-btn {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
