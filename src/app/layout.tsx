import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pavan Kumar Vinukonda | Full Stack Developer & Business Automation Expert",
  description: "Portfolio of Pavan Kumar Vinukonda, a passionate Full Stack Developer with 5+ years of experience specializing in React, Node.js, AWS Cloud services, and WhatsApp Automation systems.",
  keywords: ["Full Stack Developer", "WhatsApp Cloud API", "Node.js", "Koa.js", "ReactJS", "AWS Cloud", "CRM Integration", "Business Automation", "Freelance Developer"],
  authors: [{ name: "Pavan Kumar Vinukonda" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Pavan Kumar Vinukonda | Full Stack Developer & Business Automation Expert",
    description: "Full Stack MERN & AWS developer specializing in custom SaaS and WhatsApp/CRM communication workflows.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
