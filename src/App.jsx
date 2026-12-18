import { useState } from "react";

const CV_PDF = "/Renato Macedo - CV 2026.pdf";
const LINKEDIN = "https://linkedin.com/in/renato-macedo-profile";
const GITHUB = "https://github.com/renatomacedo1";
const EMAIL = "renato_macedo_1@hotmail.com";

export default function App() {
  const [tab, setTab] = useState("overview");

  const tabs = [
    ["overview", "Overview"],
    ["portfolio", "Projects"],
    ["cv", "CV"],
    ["contact", "Contact"],
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Renato Macedo</h1>
            <p className="text-gray-600">
              Software Engineer · Business Applications, .NET & Computer Vision
            </p>
          </div>
          <nav className="mt-4 md:mt-0 flex flex-wrap gap-2 md:gap-6">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`${tabButtonBase} ${
                  tab === id ? tabButtonActive : tabButtonInactive
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="flex-grow w-full max-w-screen-xl mx-auto px-6 py-16">
        {tab === "overview" && <Overview setTab={setTab} />}
        {tab === "portfolio" && <Portfolio setTab={setTab} />}
        {tab === "cv" && <CV />}
        {tab === "contact" && <Contact />}
      </main>

      {/* Footer */}
      <footer className="border-t bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50">
        <div className="max-w-screen-xl mx-auto px-6 py-6 text-sm text-gray-600">
          Software Engineer · Alto Minho, Portugal · Open to full-time roles
          (remote / hybrid)
        </div>
      </footer>
    </div>
  );
}

const tabButtonBase =
  "px-3 py-2 rounded-lg text-sm font-medium transition-colors";

const tabButtonActive = "bg-blue-100 text-blue-700 font-semibold";

const tabButtonInactive = "text-gray-600 hover:text-blue-700 hover:bg-blue-50";

const primaryButton =
  "inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors";

const secondaryButton =
  "inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors";

function Overview({ setTab }) {
  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
        {/* Photo */}
        <div className="relative md:col-span-1 h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-xl">
          <img
            src="/renato_bw.png"
            alt="Renato Macedo"
            className="absolute inset-0 w-full h-full object-cover object-top scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 via-transparent to-transparent"></div>
        </div>

        {/* Intro */}
        <div className="md:col-span-2 relative z-10 lg:pl-8">
          <span className="inline-block mb-4 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
            Open to full-time software engineering roles · Remote / Hybrid
            (North of Portugal)
          </span>

          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            I build software that replaces spreadsheets, paperwork and manual
            processes with{" "}
            <span className="text-blue-600">
              applications people actually use every day.
            </span>
          </h2>

          <p className="text-gray-600 mb-6">
            Software engineer with 5+ years building business and industrial
            applications. As sole developer, I designed and built a planning and
            operations platform that replaced Excel-based workflows and has been
            in daily use by ~20 staff since 2021. I also built computer-vision
            solutions (YOLOv5/YOLOv8) in two industrial R&D projects, from model
            training tools in C#/.NET to a real-time defect-detection pipeline
            in Python.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href={CV_PDF} className={primaryButton} download>
              Download CV
            </a>
            <button onClick={() => setTab("portfolio")} className={secondaryButton}>
              See projects
            </button>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryButton}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Key facts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Fact value="5+ years" label="Software development for industrial and engineering operations" />
        <Fact value="Since 2021" label="Planning platform I built is still used daily by ~20 staff" />
        <Fact value="2 R&D projects" label="Industrial computer vision with YOLOv5 / YOLOv8" />
      </div>

      {/* What I work on */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-gray-900">What I work on</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Area title="Business Applications & Process Automation">
            Internal tools that replace spreadsheets and manual workflows:
            scheduling, resource allocation, maintenance tracking and reporting,
            built with the people who use them.
          </Area>
          <Area title="Backend & Databases">
            Server-side applications, authentication and data models in
            C#/.NET, Node.js and Python, on SQL Server, PostgreSQL, MySQL and
            MongoDB.
          </Area>
          <Area title="Industrial Computer Vision">
            Image capture, labelling and YOLO model training inside desktop
            applications, and real-time processing pipelines in Python with
            multiprocessing.
          </Area>
          <Area title="IT Infrastructure">
            Active Directory, Microsoft 365, Windows Server and user support for
            day-to-day company operations.
          </Area>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          Tech stack: C# · .NET / Windows Forms / ASP.NET · VB.NET · Python ·
          JavaScript · Node.js / Express · Next.js · React · SQL Server ·
          PostgreSQL · MySQL · MongoDB · YOLOv5 / YOLOv8
        </div>
      </div>

      {/* Secondary: clients */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-blue-100">
        <h3 className="text-lg font-semibold mb-2">
          Also available for freelance projects and training
        </h3>
        <p className="text-gray-600 mb-4">
          Custom business applications and process automation for companies in
          Alto Minho and beyond, and technical training as a certified trainer
          (CCP).
        </p>
        <button onClick={() => setTab("contact")} className={secondaryButton}>
          Get in touch
        </button>
      </div>
    </div>
  );
}

function Fact({ value, label }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-600">
      <div className="text-2xl font-bold text-blue-600">{value}</div>
      <div className="text-gray-600 text-sm mt-1">{label}</div>
    </div>
  );
}

function Area({ title, children }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{children}</p>
    </div>
  );
}

function Portfolio({ setTab }) {
  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-bold">Projects</h2>

      <p className="text-gray-600 mb-2">
        Selected projects, presented by problem, approach and outcome. Some were
        developed under confidentiality agreements, so descriptions are kept at
        a general level.
      </p>

      <Project
        title="Planning & Operations Platform"
        context="An engineering and inspection company coordinating technicians, equipment and maintenance through spreadsheets."
        solution="As sole developer, I designed, built and deployed a web platform that replaced Excel-based planning with centralised scheduling and resource allocation. I owned the full lifecycle: requirements with users, data model, authentication, deployment, backups and support."
        tech="Node.js, Express, Handlebars, MongoDB, JWT"
        highlights={[
          "In production since 2021 and still used daily by ~20 technical and management staff",
          "Scheduling and resource allocation with conflict prevention to reduce equipment and technician downtime",
          "Maintenance notifications and event tracking for equipment failures, audits and disruptions",
          "Reporting and data export for operational analysis",
        ]}
      />

      <Project
        title="Computer Vision Module — Industrial R&D Consortium"
        context="A multi-company R&D project funded under Portugal’s Recovery and Resilience Plan (PRR): a desktop application to train object-detection models and use detections to drive an AGV-mounted robot."
        solution="I developed the computer-vision module of the C#/.NET (Windows Forms) application, covering the full YOLOv8 workflow inside the app, and implemented the communication layer with the robot according to the integration specification."
        tech="C#, .NET, Windows Forms, YOLOv8"
        highlights={[
          "Image capture, annotation/labelling tools and model training in a single desktop application",
          "Robot communication layer implemented from the integration specification",
        ]}
      />

      <Project
        title="Real-Time Defect Detection (NDA)"
        context="An industrial partner needed automatic detection and classification of defects in fruit, in real time."
        solution="In a team of four, I co-developed a Python computer-vision system with a multiprocessing pipeline. I worked directly with the partner company’s team and evaluated alternative approaches to meet real-time throughput requirements and to track rotating fruit so that each defect is counted only once."
        tech="Python, YOLOv5, multiprocessing"
      />

      <Project
        title="StylePicker"
        context="Personal product: an outfit planner app."
        solution="Designed, built and published a consumer app on Google Play and the App Store, including in-app premium purchases."
        tech="Next.js"
      />

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-blue-100">
        <h3 className="text-lg font-semibold mb-2 text-blue-600">
          Need something similar for your business?
        </h3>
        <p className="text-gray-600 mb-4">
          I take on freelance projects in business applications and process
          automation.
        </p>
        <button onClick={() => setTab("contact")} className={secondaryButton}>
          Get in touch
        </button>
      </div>
    </div>
  );
}

function Project({ title, context, solution, tech, highlights, link }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-600">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <p className="text-gray-600 mb-2">
        <strong>Context:</strong> {context}
      </p>

      <p className="text-gray-600 mb-2 whitespace-pre-line">
        <strong>Solution:</strong> {solution}
      </p>

      <p className="text-gray-600 mb-4">
        <strong>Technologies:</strong> {tech}
      </p>

      {highlights?.length > 0 && (
        <ul className="list-disc list-inside text-gray-600 mb-4">
          {highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm font-medium text-blue-600 underline hover:text-blue-800"
        >
          Visit project →
        </a>
      )}
    </div>
  );
}

function CV() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-3xl font-bold">Curriculum Vitae</h2>
        <a href={CV_PDF} className={primaryButton} download>
          Download PDF
        </a>
      </div>

      <TimelineBlock
        title="Software Engineer – ISQCTAG Automotive Technologies"
        period="2023 – 2025"
        note="Invited back by the company after Devoteam. Role ended when the company discontinued in-house software development."
        items={[
          "Developed the computer-vision module of a C#/.NET (Windows Forms) desktop application for a multi-company R&D consortium project funded under Portugal’s Recovery and Resilience Plan (PRR).",
          "Built the full YOLOv8 workflow in the application: image capture, annotation/labelling tools, and model training.",
          "Implemented the communication layer with an AGV-mounted robot according to the integration specification, so that detected objects could drive robot motion.",
          "Co-developed, in a team of four, a Python computer-vision system (YOLOv5) for real-time detection and classification of defects in fruit, in partnership with an external company.",
          "Worked directly with the partner company’s team; evaluated alternative approaches to meet real-time throughput requirements and to track rotating fruit so each defect is counted only once (multiprocessing pipeline).",
          "Maintained and enhanced business-critical applications used in daily operations.",
          "Supported internal IT infrastructure (Active Directory, Microsoft 365, Windows Server) and planned the Wi-Fi network for new facilities (access point selection and placement).",
        ]}
      />

      <TimelineBlock
        title="Full Stack Developer – Devoteam"
        period="2022 – 2023"
        items={[
          "Hired for a client project that was cancelled before kickoff; completed the Devoteam Academy backend track (Node.js, React, Redis) while awaiting allocation. Contract ended as no client project became available.",
        ]}
      />

      <TimelineBlock
        title="Software Developer – ISQ / ISQCTAG"
        period="2020 – 2022"
        items={[
          "As sole developer, designed and built a planning and operations management platform (Node.js, Express, Handlebars, MongoDB) — in production since 2021 and still used daily by ~20 technical and management staff.",
          "Replaced Excel-based planning with centralised scheduling, resource allocation, maintenance tracking and reporting; added conflict prevention to reduce equipment and technician downtime.",
          "Built event tracking for equipment failures, audits and disruptions, giving management visibility into the causes of delays.",
          "Owned the full lifecycle: requirements with users, data model, JWT authentication, automated production backups, deployment and support.",
          "Developed enterprise features in VB.NET/ASP.NET and optimised SQL Server queries and stored procedures.",
        ]}
      />

      <TimelineBlock
        title="Education & Certifications"
        items={[
          "BSc in Computer Engineering — Instituto Politécnico de Viana do Castelo (2019)",
          "Certified Trainer — Certificado de Competências Pedagógicas (CCP) (2026)",
        ]}
      />

      <TimelineBlock
        title="Languages"
        items={["Portuguese (native)", "English (professional working proficiency)"]}
      />
    </div>
  );
}

function TimelineBlock({ title, period, note, items }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-600">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
        <h3 className="text-xl font-semibold">{title}</h3>
        {period && <span className="text-sm text-gray-500">{period}</span>}
      </div>
      {note && <p className="text-sm italic text-gray-500 mb-3">{note}</p>}
      <ul className="list-disc list-outside pl-5 text-gray-600 space-y-1 mt-2">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <div className="max-w-3xl space-y-10">
      <h2 className="text-3xl font-bold">Contact</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-blue-600">
          <h3 className="text-lg font-semibold mb-2">Recruiters & hiring managers</h3>
          <p className="text-gray-600 mb-4">
            I’m open to full-time software engineering roles, remote or hybrid
            in the North of Portugal.
          </p>
          <a href={CV_PDF} className={primaryButton} download>
            Download CV
          </a>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-2">Businesses</h3>
          <p className="text-gray-600">
            Freelance projects in business applications and process automation,
            and technical training as a certified trainer (CCP).
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <p className="flex items-center gap-3">
          <img src="/email.svg" alt="Email" className="w-5 h-5" />
          <a className="text-blue-600 underline hover:text-blue-800" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>

        <p className="flex items-center gap-3">
          <img src="/linkedin.svg" alt="LinkedIn" className="w-5 h-5" />
          <a
            className="text-blue-600 underline hover:text-blue-800"
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </p>

        <p className="flex items-center gap-3">
          <img src="/github.svg" alt="GitHub" className="w-5 h-5" />
          <a
            className="text-blue-600 underline hover:text-blue-800"
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </p>
      </div>
    </div>
  );
}
