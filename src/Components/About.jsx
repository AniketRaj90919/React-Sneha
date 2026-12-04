import "../CSS/About.css";
import AboutCard from "./AboutCard";

function About() {
  return (
    <section id="about" className="about-section">

      <h2>About This Project</h2>

      <p>
        This comprehensive template is designed for students and developers
        to practice modern web fundamentals—responsive layouts, accessible
        forms, client-side state management, and component architecture—
        without any frameworks or complex build processes.
      </p>

      <div className="about-cards">
        <AboutCard />
        <AboutCard />
        <AboutCard />
        <AboutCard />
        <AboutCard />
        <AboutCard />
      </div>

    </section>
  );
}

export default About;