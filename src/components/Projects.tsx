import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "OpsVera Telecalling Software",
      category: "CRM & Telephony Automation",
      desc: "A high-volume enterprise telecalling platform designed for sales and support teams. Integrates cloud telephony APIs for click-to-call, automated dialers, call recordings, live agent monitoring, and real-time analytics dashboards to optimize lead conversion pipelines.",
      tags: ["React.js", "Node.js", "Express", "PostgreSQL", "WebRTC", "Socket.io"]
    },
    {
      title: "SVK Bites E-commerce Site",
      category: "E-commerce & Retail Tech",
      desc: "A premium, high-performance direct-to-consumer e-commerce platform built for a food/bites brand. Features a smooth, responsive storefront, instant search, optimized cart and checkout flows, secure payment integration, and a comprehensive backend inventory system.",
      tags: ["React.js", "Next.js", "Node.js", "MongoDB", "Stripe API", "CSS Modules"]
    },
    {
      title: "MyLoadn CRM Android App",
      category: "Mobile App & CRM Tools",
      desc: "A dedicated React Native mobile CRM application developed to manage customer relationships and sales pipelines on mobile devices. Features offline-first capabilities, real-time client interaction tracking, call log logging, push notifications, and automated follow-up reminders.",
      tags: ["React Native", "TypeScript", "SQLite", "REST APIs", "Push Notifications"]
    },
    {
      title: "OpsVera Sim-based Telecalling APK",
      category: "Mobile & Telephony Tools",
      desc: "A specialized SIM-based telecalling Android application (APK) that turns standard mobile devices into active agent terminals. Enables calls directly through SIM cards, automates call tracking, manages recording uploads, and synchronizes call history seamlessly with a central cloud database.",
      tags: ["Android APK", "Kotlin", "SIM Calling APIs", "SQLite", "Background Services", "REST APIs"]
    },
    {
      title: "WhatsApp Automation Platform",
      category: "Automation & Messaging API",
      desc: "Developed a customizable WhatsApp automation platform using the WhatsApp Cloud API. Features webhook-based architecture, real-time message syncing, automatic template messaging, session chat loops, lead nurturing systems, and deep integration with customer CRM platforms.",
      tags: ["Node.js", "Express", "Meta Graph API", "Webhooks", "PostgreSQL", "AWS SQS"]
    },
    {
      title: "B2CClub POS Software",
      category: "SaaS & Retail Tech",
      desc: "A scalable POS billing, inventory management, subscription handling, and analytics software. Programmed interactive POS interfaces and built Koa.js microservices to process inventory tracking, payment gateways, and automated receipt dispatches.",
      tags: ["React.js", "Material UI", "Koa.js", "MongoDB", "AWS Amplify", "RDS"]
    },
    {
      title: "Leadial CRM",
      category: "CRM & Business Tools",
      desc: "Telecalling and lead management tool. Integrated Exotel telephony APIs, Excel and Google sheets importing workflows, automated callback notifications via WhatsApp, and built MongoDB aggregation query pipelines for advanced lead analytics.",
      tags: ["TypeScript", "React", "Node.js", "Exotel API", "MongoDB", "AWS Lambda"]
    },
    {
      title: "FoodHar Platform",
      category: "Cloud Food-Tech",
      desc: "Cloud-native food tech platform. Built highly-responsive vendor and customer dashboards, integrated real-time order-tracking webhooks, automated sms/email confirmations, and managed deployment setups using S3, CloudFront and EC2.",
      tags: ["React.js", "Node.js", "Express", "MongoDB", "AWS S3 & CloudFront"]
    },
    {
      title: "Berrung Signage",
      category: "IoT Remote Content Management",
      desc: "An Australia-based digital signage system with remote content management. Implemented media-asset hosting modules, low-latency device status polling logs, and scheduling timelines for displaying remote multimedia feeds.",
      tags: ["Node.js", "React", "AWS S3", "Redis", "Cron Schedulers"]
    },
    {
      title: "Vesne Workflow Tracker",
      category: "Productivity Tool",
      desc: "A clean internal task tracking and workflow management system. Enabled teams to assign task tickets, set due dates, log progress logs, and trigger email alerts upon task stage switches.",
      tags: ["TypeScript", "React", "Express", "Sequelize", "PostgreSQL"]
    }
  ];

  return (
    <section id="projects" className="section" style={{ background: "rgba(7, 3, 36, 0.2)" }}>
      <div className="container">
        <div className="badge badge-purple" style={{ display: "block", margin: "0 auto 16px auto", width: "fit-content" }}>
          Case Studies
        </div>
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A selection of SaaS systems, automation platforms, and digital products I have built and deployed for clients worldwide.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="glass-card project-card">
              <div className="project-header">
                <div>
                  <span className="project-meta">{project.category}</span>
                  <h3 className="project-title" style={{ marginTop: "8px" }}>{project.title}</h3>
                </div>
              </div>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="project-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
