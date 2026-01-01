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
            <p className="text-gray-600">IT & Computer Vision Consultant</p>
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
          Building reliable AI and IT systems for real-world problems.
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
      <div className="w-full h-64 md:h-80 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
        Image / Photo / Diagram
      </div>
      {/* Text */}
      <div>
        <h2 className="text-3xl font-bold mb-4">What I Do</h2>
        <p className="text-gray-600 mb-6">
          I design and implement AI-driven computer vision systems and robust IT
          infrastructures for industrial and business environments.
        </p>

        <div className="grid gap-6">
          <div>
            <h3 className="font-semibold">Computer Vision & AI</h3>
            <p className="text-gray-600">
              YOLO-based systems, image labeling pipelines, model training and
              deployment.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Custom Software Development</h3>
            <p className="text-gray-600">
              C# / .NET and Node.js applications with API and robotics
              integration.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">IT Infrastructure & Cloud</h3>
            <p className="text-gray-600">
              Active Directory, Microsoft 365, infrastructure planning and
              security.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Technical Leadership</h3>
            <p className="text-gray-600">
              Project coordination, technical consulting and small team
              leadership.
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
        title="IT & Computer Vision Consultant (Freelance)"
        period="2024 – Present"
        items={[
          "Design and development of AI-driven computer vision systems",
          "YOLO model integration into C#/.NET applications",
          "Image capture, labeling, training and deployment pipelines",
          "Industrial robotics API integration",
          "IT consulting and infrastructure planning",
        ]}
      />

      <TimelineBlock
        title="Head of IT / Computer Vision Engineer"
        period="Previous Company"
        items={[
          "Led the IT department and managed company-wide infrastructure",
          "Administered Active Directory and Microsoft 365",
          "Planned IT infrastructure for new corporate facilities",
          "Led a team of 4 developers",
          "Developed and deployed YOLO-based computer vision systems",
        ]}
      />

      <TimelineBlock
        title="Software Engineer – Devoteam"
        period="2022 – 2024"
        items={[
          "Feature development and bug fixing in internal projects",
          "Advanced training in Node.js, Redis and React",
          "AWS Certified Cloud Practitioner",
        ]}
      />

      <TimelineBlock
        title="Software Engineer – ISQ & CTAG"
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
