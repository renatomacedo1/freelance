import { useState } from "react";

export default function App() {
  const [tab, setTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="max-w-screen-xl mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Renato Macedo</h1>
            <p className="text-gray-600">
              Technology Consultant & Software Engineer
            </p>
          </div>
          <nav className="mt-4 md:mt-0 flex gap-6">
            <button
              onClick={() => setTab("overview")}
              className={`${tabButtonBase} ${
                tab === "overview" ? tabButtonActive : tabButtonInactive
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setTab("portfolio")}
              className={`${tabButtonBase} ${
                tab === "portfolio" ? tabButtonActive : tabButtonInactive
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => setTab("cv")}
              className={`${tabButtonBase} ${
                tab === "cv" ? tabButtonActive : tabButtonInactive
              }`}
            >
              CV
            </button>
            <button
              onClick={() => setTab("contact")}
              className={`${tabButtonBase} ${
                tab === "contact" ? tabButtonActive : tabButtonInactive
              }`}
            >
              Contact
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-screen-xl mx-auto px-6 py-16">
        {tab === "overview" && <Overview />}
        {tab === "portfolio" && <Portfolio />}

        {tab === "cv" && <CV />}
        {tab === "contact" && <Contact />}
      </main>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-screen-xl mx-auto px-6 py-6 text-sm text-gray-500">
          Designing and delivering technology solutions for real-world business
          challenges.
        </div>
      </footer>
    </div>
  );
}

const tabButtonBase =
  "px-3 py-2 rounded-lg text-sm font-medium transition-colors";

const tabButtonActive = "bg-gray-100 text-gray-900";

const tabButtonInactive = "text-gray-600 hover:text-gray-900 hover:bg-gray-100";

function Overview() {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      {/* Image placeholder */}
      <img
        src="./public/renato_bw.png"
        alt="Computer Vision System"
        className="w-full h-64 md:h-80 object-cover rounded-2xl"
      />
      {/* Text */}
      <div>
        <h2 className="text-3xl font-bold mb-4">What I Do</h2>
        <p className="text-gray-600 mb-6">
          I design and deliver technology solutions focused on real-world
          business outcomes. My work is solution-based, meaning projects are
          scoped, delivered, and priced according to the value and outcome, not
          hourly rates. All development is carried out remotely, with
          availability for on-site meetings in the Minho and Douro regions when
          required.
        </p>

        <div className="grid gap-6">
          <div>
            <h3 className="font-semibold">Computer Vision & AI</h3>
            <p className="text-gray-600">
              End-to-end computer vision systems using YOLO-based models,
              including image acquisition, labeling pipelines, model training,
              validation, and deployment for real-world industrial use cases.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Custom Software Development</h3>
            <p className="text-gray-600">
              Custom C# / .NET, Node.js and Python applications, focused on
              reliability and maintainability, with integration of APIs,
              industrial systems, and robotics platforms.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">IT Infrastructure & Cloud</h3>
            <p className="text-gray-600">
              Design, implementation, and maintenance of IT infrastructures,
              including Active Directory, Microsoft 365, security policies, and
              scalable infrastructure planning.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Technical Leadership</h3>
            <p className="text-gray-600">
              Technical coordination and consulting, supporting small teams and
              complex projects from concept to production-ready solutions.
            </p>
          </div>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          Tech Stack: YOLO · C# · .NET · Python · Node.js · Active Directory ·
          Microsoft 365 · SQL · MongoDB
        </div>
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-bold">Portfolio</h2>

      <p className="text-gray-600 mb-2">
        Below are selected examples of projects where I designed and delivered
        solution-oriented technology systems for industrial and business
        environments. Projects are presented with a focus on problem, approach,
        and outcome, rather than code samples. Some engagements are subject to
        confidentiality; additional details can be shared upon request.
      </p>

      <Project
        title="Industrial Computer Vision System"
        context="Industrial inspection and automation use case."
        solution="Developed a C#/.NET application integrating YOLOv11 for image capture, labeling, training and inference."
        tech="YOLOv11, C#, .NET, OpenCV, Robotics API"
        highlights={[
          "Image acquisition and dataset management",
          "Manual and assisted image labeling",
          "Robot programming API integration",
        ]}
      />

      <Project
        title="YOLOv5 Vision Projects"
        context="Multiple AI-driven computer vision projects."
        solution="Led development and implementation of YOLOv5-based systems with a team of developers."
        tech="YOLOv5, Python, Computer Vision"
        highlights={[
          "Model training and validation",
          "Team leadership",
          "Industrial deployment",
        ]}
      />

      <Project
        title="IT Infrastructure & Microsoft Ecosystem"
        context="Company-wide IT management and expansion."
        solution="Managed AD and Microsoft 365, designed IT infrastructure for new facilities."
        tech="Active Directory, Microsoft 365, Networking"
        highlights={[
          "Group Policies (GPOs)",
          "User and access management",
          "Infrastructure planning",
        ]}
      />

      <Project
        title="Personal Productivity Web Application"
        context="A personal project developed to explore and solve everyday productivity and organization challenges through a single, unified web platform."
        solution="Designed and implemented a modular web application offering multiple productivity tools, focusing on usability, performance, and maintainability.
        The project covers the full lifecycle: concept, architecture, development, deployment, and ongoing iteration."
        tech="Node.js, React, MongoDB, Express"
        highlights={[
          "Demonstrates end-to-end product development",
          "Shows long-term maintenance and evolution",
          "Highlights problem-solving beyond client work",
        ]}
      />

      <p className="text-gray-600 mb-2">
        Interested in a similar solution? Feel free to get in touch to discuss
        your project.
      </p>
    </div>
  );
}

function Project({ title, context, solution, tech, highlights }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-2">
        <strong>Context:</strong> {context}
      </p>
      <p className="text-gray-600 mb-2">
        <strong>Solution:</strong> {solution}
      </p>
      <p className="text-gray-600 mb-4">
        <strong>Technologies:</strong> {tech}
      </p>
      <ul className="list-disc list-inside text-gray-600">
        {highlights.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
    </div>
  );
}

function CV() {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-3xl font-bold">Curriculum Vitae</h2>
        <a
          href="/Renato_Macedo_CV.pdf"
          className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700"
          download
        >
          Download PDF
        </a>
      </div>

      <TimelineBlock
        title="Head of IT / Computer Vision Engineer - ISQCTAG"
        period="2023 - 2025"
        items={[
          "Led the IT department and managed company-wide infrastructure",
          "Administered Active Directory and Microsoft 365",
          "Planned IT infrastructure for new corporate facilities",
          "Led a team of 4 developers",
          "Developed and deployed YOLO-based computer vision systems",
          "YOLO model integration into C#/.NET applications",
        ]}
      />

      <TimelineBlock
        title="Software Engineer – Devoteam"
        period="2022 – 2023"
        items={[
          "Feature development and bug fixing in internal projects",
          "Advanced training in Node.js, Redis and React",
          "AWS Certified Cloud Practitioner",
        ]}
      />

      <TimelineBlock
        title="Software Engineer – ISQCTAG"
        period="2020 – 2022"
        items={[
          "End-to-end development of task planning web application",
          "Node.js, Express, MongoDB and SQL Server",
          "ASP.NET and VB.NET enterprise applications",
        ]}
      />
    </div>
  );
}

function TimelineBlock({ title, period, items }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
        <h3 className="text-xl font-semibold">{title}</h3>
        <span className="text-sm text-gray-500">{period}</span>
      </div>
      <ul className="list-disc list-inside text-gray-600 space-y-1">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <p className="text-gray-600 mb-6">
        Interested in working together or need technical consulting? Let’s talk.
      </p>
      <div className="space-y-4">
        <p>
          📧{" "}
          <a className="underline" href="mailto:renato_macedo_1@hotmail.com">
            renato_macedo_1@hotmail.com
          </a>
        </p>
        <p>
          💼{" "}
          <a
            className="underline"
            href="https://www.linkedin.com"
            target="_blank"
          >
            LinkedIn
          </a>
        </p>
        <p>
          🐙{" "}
          <a
            className="underline"
            href="https://github.com/renatomacedo1"
            target="_blank"
          >
            GitHub
          </a>
        </p>
      </div>
    </div>
  );
}
