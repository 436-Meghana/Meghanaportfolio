
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowWelcome(false), 5000);
    return () => window.clearTimeout(timer);
  }, []);

  const skills = [
    "Python", "C", "SQL", "Power BI",
    "Machine Learning", "RAG", "LLMs", "GitHub"
  ];

  const projects = [
    {
      number: "01",
      title: "Food Rescue Analysis",
      category: "DATA ANALYTICS",
      description:
        "Analyzed donation and consumption patterns using Python and Power BI to improve food redistribution and reduce food waste.",
      technologies: ["Python", "Power BI"],
      liveUrl: "https://finalfoodrescue.vercel.app/"
    },
    {
      number: "02",
      title: "Crop Advisory System",
      category: "MACHINE LEARNING",
      description:
        "Developed an ML-powered advisory platform that provides crop recommendations based on soil and weather analytics.",
      technologies: ["Python", "Scikit-learn", "Power BI"],
      codeUrl: "https://github.com/436-Meghana/Crop-Disease-Detection-System-Using-Farmer-Queries"
    },
    {
      number: "03",
      title: "Accident Shield",
      category: "IOT PROJECT",
      description:
        "Created an accident detection system using GPS, sensors and Python to support real-time emergency alerts.",
      technologies: ["Python", "Arduino", "GPS"]
    },
    {
      number: "04",
      title: "Lumie Beauty",
      category: "WEB DEVELOPMENT",
      description:
        "A beauty and cosmetics project showcasing products, services, and brand information.",
      technologies: ["React", "HTML", "CSS"],
      liveUrl: "https://lumie-beauty-wheat.vercel.app",
      codeUrl: "https://github.com/436-Meghana/React-Frontend"
    }
  ];

  return (
    <>
      {showWelcome && (
        <div className="welcome-screen" role="status" aria-live="polite">
          <div className="welcome-monogram">M</div>
          <p>Welcome to my portfolio</p>
          <h1>S Meghana</h1>
          <div className="welcome-line"></div>
        </div>
      )}
      <div className={`portfolio${showWelcome ? " portfolio-hidden" : " portfolio-visible"}`}>

      <nav className="navbar">
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-contact">Let's Talk ↗</a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section id="home" className="hero section-container">
          <div className="hero-left">
            <p className="eyebrow">
              <span className="status-dot"></span>
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <h1>
              Hello, I'm
              <br />
              <span>S. Meghana</span>
            </h1>

            <h2>Aspiring Developer & Data Analyst</h2>

            <p className="hero-description">
              I am a B.Tech student passionate about technology,
              artificial intelligence and building meaningful solutions
              to real-world problems.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work ↗
              </a>
              <a
                href={`${process.env.PUBLIC_URL}/S%20MEGHANA%20RESUME.pdf`}
                className="secondary-btn"
                download="S MEGHANA RESUME.pdf"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/436-Meghana"
                target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/s-meghana-4b1944299/"
                target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:reddymeghana808@gmail.com">
                Email ↗
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="image-frame">
              <div className="image-circle">
                <img src={`${process.env.PUBLIC_URL}/meghana.png`} alt="Meghana" />
</div>
              <div className="floating-card">
                <span className="card-star">✳</span>
                <div>
                  <strong>Curious Mind</strong>
                  <p>Always learning & creating</p>
                </div>
              </div>
              <div className="circle-decoration"></div>
            </div>
            <p className="hero-caption"> </p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="about section-container">
          <div className="section-heading">
            <h2>About <span>me.</span></h2>
          </div>

          <div className="about-content">
            <p className="about-main">
              I believe technology becomes powerful when it solves real problems. I'm S.Meghana, a B.Tech student at Alliance University with an interest in software development, data analytics and artificial intelligence. I enjoy transforming ideas into practical solutions through technology. With an interest in Artificial Intelligence, Machine Learning and Data Analytics, I am continuously exploring ways to use data and technology to solve real-world challenges. I am passionate about problem-solving, developing innovative projects and expanding my technical knowledge. I believe in continuous learning, creativity and growing through every new experience.
            </p>
          </div>

          <div className="stats">
            <div>
              <h3>03<span>+</span></h3>
              <p>Academic Projects</p>
            </div>
            <div>
              <h3>05+</h3>
              <p>Technical Skills</p>
            </div>
            <div>
              <h3>2027</h3>
              <p>Expected Graduation</p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="skills-section">
          <div className="section-container">
            <div className="section-heading">
              <h2 className="skills-heading">Skills & <span>technologies.</span></h2>
              <p className="heading-description">
                Tools and technologies I use to learn, build and explore.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-card" key={skill}>
                  <span className="skill-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{skill}</h3>
                  <span className="skill-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="projects-section section-container">
          <div className="section-heading">
            <h2>Things I've <span>built.</span></h2>
            <p className="heading-description">
              A few projects where I put my learning into practice.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <span className="project-symbol">↗</span>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.description}
                </p>

                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a
                    className="project-live-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}
                {project.codeUrl && (
                  <a
                    className="project-live-link"
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source Code ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

       
        {/* EXPERIENCE */}
<section className="experience-section">
  <div className="section-container">
    <div className="section-heading">
      <h2>Where I've <span>learned.</span></h2>
    </div>

    <div className="experience-card">
      <div className="experience-date">JUNE — SEPTEMBER 2026</div>

      <div>
        <p className="project-category">INTERNSHIP</p>
        <h3>AirKrit Pvt. Ltd.</h3>
        <h4>Data Analyst (AI/ML) Intern</h4>
        <p>
          Working as a Data Analyst (AI/ML) Intern, gaining
          practical experience in data analysis, artificial
          intelligence and machine learning.
        </p>
      </div>
    </div>
  </div>
</section>

        {/* EDUCATION */}
        
<section id="education" className="education-section section-container">
  <div className="section-heading">
    <h2>My academic <span>journey.</span></h2>
  </div>

  <div className="education-list">
    <div className="education-item">
      <div>
        <h3>Alliance University</h3>
        <p>Bengaluru, Karnataka</p>
        <p>B.Tech-CSE</p>
        <span className="education-year">2027</span>
      </div>
    </div>
  </div>
</section>

        {/* CERTIFICATIONS */}
        <section className="certifications-section">
          <div className="section-container">
            <div className="section-heading">
              <h2>Learning never <span>stops.</span></h2>
            </div>

            <div className="certification-grid">
              <div>Microsoft AI Azure-900 <span>↗</span></div>
              <div>Visualization with Power BI <span>↗</span></div>
              <div>Introduction to Machine Learning — NPTEL <span>↗</span></div>
              <div>Introduction to Data Analytics — IBM <span>↗</span></div>
              <div>Hardware and Operating Systems — IBM <span>↗</span></div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact-section section-container">
          <h2>Have an idea?<br /><span>Let's connect.</span></h2>
          <p>
            I'm always open to learning, collaborating and exploring
            exciting opportunities.
          </p>

          <a
            className="primary-btn contact-btn"
            href="mailto:reddymeghana808@gmail.com"
          >
            Say Hello ↗
          </a>
          <a
            className="primary-btn contact-btn"
            href="tel:+918618246499"
          >
            Contact
          </a>

          <div className="contact-details">
            <a href="mailto:reddymeghana808@gmail.com">
              reddymeghana808@gmail.com
            </a>
            <a href="tel:+918618246499">+91 8618246499</a>
            <span>Bengaluru, Karnataka, India</span>
          </div>
        </section>
      </main>


      </div>
    </>
  );
}

export default App;
