import React from "react";

export default function Services() {
  const services = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
      ),
      title: "SaaS & Full-Stack Web Apps",
      desc: "Robust, custom-built web applications using React, Node.js, Koa.js, and TypeScript. Optimized for speed, security, and responsive layouts across all device types."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      ),
      title: "WhatsApp Cloud API Bots",
      desc: "Custom WhatsApp automation solutions. Set up webhooks for real-time customer chats, session bots, template messaging (reminders, bills, OTPs), and Meta Graph API integrations."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
      ),
      title: "Business & CRM Automation",
      desc: "Automate leads pipelines by connecting platforms like Exotel, Google Sheets, databases, and custom call-tracking modules directly with marketing automation channels."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a6 6 0 0 0 0-12z"></path></svg>
      ),
      title: "AWS Cloud Deployments & Serverless",
      desc: "Set up high-performance AWS clouds. Optimize costs and performance using serverless AWS Lambda backend services, S3 hosting, CloudFront CDN, and Cognito auth."
    }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="badge badge-purple" style={{ display: "block", margin: "0 auto 16px auto", width: "fit-content" }}>
          What I Do
        </div>
        <h2 className="section-title">Freelance Offerings & Services</h2>
        <p className="section-subtitle">
          Engineered to scale. I help businesses automate communication pipelines, transition to high-performance cloud frameworks, and deploy custom SaaS applications.
        </p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="glass-card service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title text-gradient-cyan-purple">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
