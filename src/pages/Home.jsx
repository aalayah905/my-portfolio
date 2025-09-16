import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Hello, my name is Aalayah Rodriguez</h1>
      <p>Mission: my mission is to become a full time software engineer.</p>
      <p>
        <Link to="/about">About Me</Link> • <Link to="/projects">View Projects</Link>
      </p>
    </section>
  );
}

