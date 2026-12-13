import SectionTitle from "../SectionTitle/SectionTitle";
import "./About.css";
export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionTitle title="About Me" />
        <div className="about">
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80"
            alt="Computer workspace"
          />
          <div>
            <h3>Hello! I am learning React.</h3>
            <p>
              I am a beginner web developer. I like learning new things and
              making websites. I am practicing HTML, CSS, JavaScript and React.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
