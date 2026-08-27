import React from "react";

export default function Experience() {
  const experienceHighlights = [
    {
      title: "Full Stack Web Apps",
      years: "5+ Years",
      desc: "End-to-end web engineering using modern frontend and backend architectures.",
      techs: ["React.js", "Next.js", "Node.js", "Express", "Koa.js", "TypeScript"],
      colorClass: "text-gradient-cyan-purple"
    },
    {
      title: "WhatsApp & CRM Automation",
      years: "5+ Years",
      desc: "Setting up communication automation channels, telephony pipelines, and custom bots.",
      techs: ["WhatsApp Cloud API", "Meta Graph API", "Webhooks", "Exotel API", "CRM Systems"],
      colorClass: "text-gradient-purple-pink"
    },
    {
      title: "Database Architecture & ORMs",
      years: "5+ Years",
      desc: "Designing secure, high-performance database environments and object-relational mapping.",
      techs: ["SQLite", "PostgreSQL", "MongoDB", "Sequelize", "Prisma ORM"],
      colorClass: "text-gradient-blue-cyan"
    },
    {
      title: "Mobile App Development",
      years: "3+ Years",
      desc: "Building cross-platform mobile apps and native Android applications.",
      techs: ["React Native", "Android SDK", "Kotlin", "Java", "APK Distribution"],
      colorClass: "text-gradient-cyan-purple"
    },
    {
      title: "Cloud & VPS Hosting",
      years: "4+ Years",
      desc: "Deploying production-ready servers and microservices to public cloud networks.",
      techs: ["AWS Lambda & EC2", "AWS S3 & SQS", "Hostinger VPS", "GoDaddy VPS", "CI/CD"],
      colorClass: "text-gradient-purple-pink"
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="badge badge-purple" style={{ display: "block", margin: "0 auto 16px auto", width: "fit-content" }}>
          Experience
        </div>
        <h2 className="section-title">5+ Years of Experience Showcase</h2>
        <p className="section-subtitle">
          A showcase of my 5+ years of professional experience across core technology domains, frameworks, and system architectures.
        </p>

        <div className="services-grid">
          {experienceHighlights.map((highlight, index) => (
            <div key={index} className="glass-card" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span className="project-meta" style={{ fontSize: "0.8rem", padding: "4px 10px" }}>{highlight.years}</span>
              </div>
              <h3 className={`timeline-title ${highlight.colorClass}`} style={{ fontSize: "1.4rem", fontWeight: "700", marginBottom: "8px" }}>
                {highlight.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.5", marginBottom: "20px", flexGrow: 1 }}>
                {highlight.desc}
              </p>
              <div className="project-tags" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {highlight.techs.map((tech, tIdx) => (
                  <span key={tIdx} className="project-tag" style={{ fontSize: "0.75rem" }}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
