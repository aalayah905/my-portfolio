export default function About() {
  return (
    <section>
      <h2>About Me</h2>
      <img
        src="/profile pic.png"
        alt="Aalayah"
        style={{ width: 140, height: 140, objectFit: "cover", borderRadius: 12 }}
      />
      <p>
       Aalayah Rodriguez - I'm a software engineering student at centennial college.
      </p>
      <p><a href="/resume.pdf" target="_blank" rel="noreferrer">View my résumé (PDF)</a></p>
    </section>
  );
}