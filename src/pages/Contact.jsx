/*
  File: src/pages/Contact.jsx
  Author: Aalayah Rodriguez
  StudentID: 801080934
  Date: 2025-09-16
  Description: Contact info + form.
*/

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const [form, setForm] = useState({ first: "", last: "", phone: "", email: "", message: "" });
  const navigate = useNavigate();

  function handleChange(e) {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Contact form submitted:", form);
    alert("Message captured. Redirecting to Home.");
    navigate("/");
  }

  return (
    <section>
      <h2>Contact Me</h2>
      <div className="panel">
        <p><strong>Email:</strong> aalayah905@gmail.com</p>
        <p><strong>Phone:</strong> (289) 543-6977</p>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ marginTop: 12 }}>
        <div className="row">
          <input name="first" placeholder="First name" value={form.first} onChange={handleChange} required />
          <input name="last" placeholder="Last name" value={form.last} onChange={handleChange} required />
        </div>
        <div className="row">
          <input name="phone" placeholder="Contact number" value={form.phone} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        </div>
        <textarea name="message" rows={5} placeholder="Message" value={form.message} onChange={handleChange} />
        <button type="submit" className="btn">Send message</button>
      </form>
    </section>
  );
}
