import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="about" className="container" style={{ position: "relative" }}>
      <div className="hero-wrapper">
        <div className="hero-content" style={{ textAlign: "left" }}>
          <div className="badge">
            <span style={{ marginRight: "6px" }}>👋</span> Available for Freelance & Contract
          </div>
          
          <h1 className="hero-headline">
            Building Scalable Web Apps &{" "}
            <span className="text-gradient-cyan-purple">WhatsApp Automation</span> Systems
          </h1>
          
          <p className="hero-description">
            Hi, I&apos;m <strong>Pavan Kumar Vinukonda</strong>. A Full Stack Developer with nearly 6 years of experience designing high-performance REST APIs, custom CRMs, cloud architectures on AWS, and end-to-end messaging workflows using the WhatsApp Cloud API.
          </p>
          
          <div className="hero-ctas">
            <a href="#contact" className="btn-primary">
              Discuss Your Project
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "4px" }}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
            <a href="#projects" className="btn-secondary">
              View Work
            </a>
          </div>

          <div style={{
            display: "flex",
            gap: "40px",
            marginTop: "60px",
            flexWrap: "wrap",
            borderTop: "1px solid var(--border-glass)",
            paddingTop: "30px"
          }}>
            <div>
              <h3 style={{ fontSize: "2rem", fontWeight: "800", color: "var(--accent-cyan)", marginBottom: "4px" }}>5+</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "500" }}>Years Experience</p>
            </div>
            <div>
              <h3 style={{ fontSize: "2rem", fontWeight: "800", color: "var(--accent-purple)", marginBottom: "4px" }}>20+</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "500" }}>Projects Delivered</p>
            </div>
            <div>
              <h3 style={{ fontSize: "2rem", fontWeight: "800", color: "var(--accent-pink)", marginBottom: "4px" }}>100%</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: "500" }}>Reliable AWS Deploys</p>
            </div>
          </div>
        </div>

        <div className="hero-image-area">
          <div className="hero-image-border"></div>
          <div className="hero-image-container">
            <Image
              src="/profile_avatar.jpg"
              alt="Pavan Kumar Vinukonda - Developer Avatar"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
