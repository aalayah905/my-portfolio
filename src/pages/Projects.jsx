/*
  File: src/pages/Projects.jsx
  Author: Aalayah Rodriguez
  StudentID: 801080934
  Date: 2025-09-16
  Description: Displays three highlighted projects.
*/


import React from "react";

function ProjectCard({ src, title, role, desc }) {
  return (
    <div className="card">
      <img
        src={src}
        alt={title}
        style={{ width: "100%", height: 180, objectFit: "cover" }}
      />
      <h4>{title}</h4>
      <p><strong>Role:</strong> {role}</p>
      <p>{desc}</p>
    </div>
  );
}

export default function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <div className="grid">
        <ProjectCard
          src="/math.png"
          title="table generator"
          role="Developer"
          desc="Built table generator."
        />

        <ProjectCard
          src="/apple.png"
          title="Apple site"
          role="Developer"
          desc="Created an Apple website showing new devices."
        />

        <ProjectCard
          src="/drop box.png"
          title="Dropbox"
          role="Developer"
          desc="Made a Dropbox that places photos."
        />
      </div>
    </section>
  );
}
