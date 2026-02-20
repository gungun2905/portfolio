import "./project.css";

const projects = [
  {
    title: "E-Commerce Website",
    desc: "Dream Decor – full e-commerce UI with product pages & cart",
    tech: "Html • CSS • JS",
  },
  {
    title: "Gym Management System",
    desc: "Member management, plans & admin dashboard",
    tech: "Html •CSS• JavaScript",
  },
  {
    title: "QR Code Generator",
    desc: "Generate QR codes instantly using API",
    tech: "React • API",
  },
  {
    title: "Login & Registration UI",
    desc: "Modern authentication UI design",
    tech: "HTML • CSS • JS",
  },
  {
    title: "Instagram Clone",
    desc: "UI clone with feed & profile layout",
    tech: "Html •CSS• JavaScript",
  },
  {
    title: "Weather App",
    desc: "Live weather using OpenWeather API",
    tech: "React • API",
  },
  {
    title: "Calculator",
    desc: "Basic calculator with clean UI",
    tech: "JavaScript",
  },
  {
    title: "Honeypot Implementation",
    desc: "Cybersecurity honeypot for attack detection",
    tech: "Networking • Security",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="project-grid">
        {projects.map((p, index) => (
          <div className="project-card" key={index}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <span>{p.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
