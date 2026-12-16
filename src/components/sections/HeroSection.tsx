"use client";

import Elias from "@/components/ui/elias-author-hero";
import { siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <Elias
      brand={{ name: "ADITYA", href: "#top" }}
      navLinks={{
        left: [
          { label: "Loop", href: "#journey" },
          { label: "About", href: "#about" },
        ],
        right: [
          { label: "Work", href: "#work", active: true },
          { label: "Experience", href: "#experience" },
        ],
      }}
      navCta={{ label: "Contact", href: "#contact" }}
      navStatus={{ label: "MUMBAI", detail: "OPEN TO BUILD" }}
      name={{ first: "ADITYA", last: "PANDEY" }}
      intro={{
        roles: ["AI/ML Developer", "Builder", "Community Leader"],
        headline: ["I don't have all the answers.", "I build to find them."],
        description:
          "I build practical AI-powered systems — from medical identity to intelligent stadium operations.",
      }}
      portrait={{
        src: "/builder-character.svg",
        alt: "Original pixel-art illustration of a builder with headphones and laptop",
        width: 640,
        height: 800,
      }}
      books={[
        {
          label: "Project 01",
          title: "SahayID",
          coverLines: ["SAHAY", "ID"],
          topics: ["Medical ID", "Break-Glass"],
          art: "sunrise",
          colors: { cover: "#171713", type: "#F7F5EF", spine: "#FF4B1F" },
          chapter: "Chapter 01",
          chapterTitle: "Routing Token, Not Raw PHI",
          text: "QR-based medical identity routing with ephemeral Break-Glass access, role-based portals, and audit logging.",
        },
        {
          label: "Project 02",
          title: "StadiumMind",
          coverLines: ["STADIUM", "MIND"],
          topics: ["Multi-Agent", "Telemetry"],
          art: "lamp",
          colors: { cover: "#2B2B25", type: "#F0E8C9", spine: "#FF4B1F" },
          chapter: "Chapter 02",
          chapterTitle: "Simulated Venue Ops",
          text: "Multi-agent orchestration for crowd ingress, step-free routing, multilingual guidance, and emergency dispatch scenarios.",
        },
        {
          label: "Project 03",
          title: "CarbonWise AI",
          coverLines: ["CARBON", "WISE AI"],
          topics: ["PWA", "What-If Sim"],
          art: "path",
          colors: { cover: "#171713", type: "#B8C6A5", spine: "#FF4B1F" },
          chapter: "Chapter 03",
          chapterTitle: "Personal Footprint Lab",
          text: "Zero-dependency offline PWA for annual emissions tracking, What-If habit simulation, and rule-based Smart Coach tips.",
        },
      ]}
      bookCard={{
        href: "#work",
        open: "Open case study preview for",
        close: "Close and show next project",
        folio: "01",
      }}
      letter={{
        eyebrow: "BUILDER NOTE",
        greeting: "Dear tomorrow,",
        stamp: "SHIPPED",
        postmark: "MUMBAI",
        seal: "AP",
        sealing: "Sealing note for",
        counter: "Note",
        messages: [
          "I don't have all the answers. I build to find them — one working system at a time.",
          "Explore the problem, question assumptions, ship usable code, test edge cases, and keep improving.",
          "From SahayID to StadiumMind, turn curiosity into technology that holds up outside a slide deck.",
        ],
      }}
      socialLinks={[
        { label: "GitHub", href: siteConfig.githubUrl },
        { label: "LinkedIn", href: siteConfig.linkedinUrl },
        { label: "Email", href: `mailto:${siteConfig.email}` },
      ]}
    />
  );
}
