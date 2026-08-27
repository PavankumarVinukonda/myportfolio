import React from "react";

export default function Skills() {
  const categories = [
    {
      title: "Core Languages & Frontend",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gradient-cyan-purple"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
      ),
      skills: [
        "JavaScript",
        "TypeScript",
        "Java",
        "Kotlin",
        "Python",
        "React.js",
        "Astro.js",
        "TypeScript TSX",
        "Redux & Context API",
        "Material UI & CSS3",
        "Responsive UI Design"
      ]
    },
    {
      title: "Backend & Database Development",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gradient-cyan-purple"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path></svg>
      ),
      skills: [
        "Node.js",
        "ExpressJS",
        "Koa.js (Scalable APIs)",
        "FastAPI (Python Backends)",
        "RESTful APIs & GraphQL",
        "Sequelize & Prisma ORMs",
        "SQLite Database",
        "PostgreSQL Database",
        "MongoDB (NoSQL & Aggregations)",
        "Redis Caching"
      ]
    },
    {
      title: "WhatsApp API & Automation",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gradient-cyan-purple"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      ),
      skills: [
        "WhatsApp Cloud API",
        "WhatsApp Business Platform",
        "Webhook Integrations",
        "Template Messaging",
        "Meta Graph API Pipelines",
        "Session bots & Automated Chats",
        "Exotel & CRM Integrations",
        "Lead Engagement Workflows"
      ]
    },
    {
      title: "AWS Cloud & Infrastructure",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gradient-cyan-purple"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
      ),
      skills: [
        "Serverless AWS Lambda",
        "AWS EC2 & S3 Buckets",
        "Hostinger VPS",
        "GoDaddy VPS",
        "AWS RDS databases",
        "AWS SQS queues & SNS",
        "AWS Cognito & SES mail",
        "Amplify & CloudFront CDN",
        "Serverless Framework",
        "CI/CD Git Pipelines"
      ]
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: "rgba(7, 3, 36, 0.2)" }}>
      <div className="container">
        <div className="badge badge-purple" style={{ display: "block", margin: "0 auto 16px auto", width: "fit-content" }}>
          Stack
        </div>
        <h2 className="section-title">Niche Expertise & Skills</h2>
        <p className="section-subtitle">
          Highly specialized in building reactive user interfaces, backend REST APIs/microservices, robust cloud deploys, and deep CRM & WhatsApp business integrations.
        </p>

        <div className="skills-grid">
          {categories.map((category, index) => (
            <div key={index} className="glass-card skill-category">
              <h3 className="skill-category-title">
                {category.icon}
                <span className="text-gradient-blue-cyan">{category.title}</span>
              </h3>
              <div className="skill-list">
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-tag">
                    <span style={{ color: "var(--accent-cyan)", fontSize: "0.75rem" }}>✦</span>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
