"use client";

import React, { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "whatsapp-bot",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    const projectLabels: Record<string, string> = {
      "whatsapp-bot": "WhatsApp Cloud API Bot",
      "fullstack-saas": "Full Stack SaaS / Web App",
      "crm-integration": "CRM & Business Automation",
      "aws-cloud": "AWS Cloud / Serverless Setup",
      "other": "Other Collaboration"
    };

    const projectLabel = projectLabels[formData.projectType] || formData.projectType;

    const messageText = `Hi Pavan,

I would like to connect for a project. Here are my details:
*Name:* ${formData.name}
*Email:* ${formData.email}
*Project Type:* ${projectLabel}
*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/918328304262?text=${encodeURIComponent(messageText)}`;
    
    setStatus("success");
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="section" style={{ background: "rgba(7, 3, 36, 0.2)" }}>
      <div className="container">
        <div className="badge badge-purple" style={{ display: "block", margin: "0 auto 16px auto", width: "fit-content" }}>
          Connect
        </div>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Have a project in mind, need WhatsApp API automation, or want to discuss a contract? Let&apos;s build something together.
        </p>

        <div className="glass-card contact-container" style={{ padding: "40px" }}>
          <div className="contact-grid">
            <div className="contact-info">
              <div>
                <h3 className="contact-info-title text-gradient-blue-cyan">Let&apos;s Connect</h3>
                <p className="contact-info-desc">
                  Fill out the form to request a consultation, or reach out directly via these channels.
                </p>
              </div>

              <div className="contact-methods">
                <div className="contact-method-card">
                  <div className="contact-method-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div className="contact-method-detail">
                    <h4>Email</h4>
                    <p><a href="mailto:pavankumarvinukonda0@gmail.com">pavankumarvinukonda0@gmail.com</a></p>
                  </div>
                </div>

                <div className="contact-method-card">
                  <div className="contact-method-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div className="contact-method-detail">
                    <h4>Phone / WhatsApp</h4>
                    <p><a href="https://wa.me/918328304262" target="_blank" rel="noopener noreferrer">+91 8328304262</a></p>
                  </div>
                </div>

                <div className="contact-method-card">
                  <div className="contact-method-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                  </div>
                  <div className="contact-method-detail">
                    <h4>LinkedIn</h4>
                    <p><a href="https://linkedin.com/in/pavan-kumar-vinukonda-249429208" target="_blank" rel="noopener noreferrer">pavan-kumar-vinukonda</a></p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {status === "success" && (
                <div className="form-feedback form-feedback-success">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  <div>
                    <strong>Message sent!</strong> Thank you, Pavan will get back to you shortly.
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="form-feedback form-feedback-error">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                  <div>
                    <strong>Error:</strong> {errorMessage}
                  </div>
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="form-input"
                  required
                  disabled={status === "loading"}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="form-input"
                  required
                  disabled={status === "loading"}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="projectType">Project Type</label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="form-select"
                  disabled={status === "loading"}
                >
                  <option value="whatsapp-bot">WhatsApp Cloud API Bot</option>
                  <option value="fullstack-saas">Full Stack SaaS / Web App</option>
                  <option value="crm-integration">CRM & Business Automation</option>
                  <option value="aws-cloud">AWS Cloud / Serverless Setup</option>
                  <option value="other">Other Collaboration</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project, timeline, and goals..."
                  className="form-textarea"
                  required
                  disabled={status === "loading"}
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%", marginTop: "10px" }}
                disabled={status === "loading"}
              >
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
