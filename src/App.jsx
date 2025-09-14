import React, { useEffect, useState } from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa"; // import icons
import "./App.css";

function App() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users/Bhanu2004/repos")
      .then((res) => res.json())
      .then((data) => setRepos(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">Bhanu Sharma</h1>
        <ul className="nav-links">
          <li><a href="#about">About Me</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#certificates">Certificates</a></li>
          <li><a href="#skills">Skills</a></li>
        </ul>
      </nav>

      {/* About Me */}
      <section id="about" className="section about">
        <div className="about-container">
          <img
            src="https://github.com/Bhanu2004/My-photo-/blob/main/my%20photo1.jpg?raw=true"
            alt="Bhanu Sharma"
            className="profile-photo"
          />
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              Hi, I’m <strong>Bhanu Sharma</strong>, a 3rd-year B.Tech student in
              <strong> Mechanical (Automotive Engineering)</strong> at
              <strong> Delhi Technological University</strong>.  
              Passionate about <strong>engineering and data</strong>, exploring how analytics, automation, and strategy can transform businesses.
            </p>
            <p>
              Hands-on experience across organizations like
              <strong> JCB India</strong>, <strong>Escorts Kubota</strong>, and
              <strong> Prasuta Ventures</strong> using <strong>Excel, SQL, Python</strong>.
            </p>

            {/* Social Buttons with Logos */}
            <div className="social-buttons">
              <a href="https://www.linkedin.com/in/bhanu-sharma-b0b434282/" target="_blank" rel="noopener noreferrer" className="icon-btn linkedin">
                <FaLinkedin size={28} />
              </a>
              <a href="https://github.com/Bhanu2004" target="_blank" rel="noopener noreferrer" className="icon-btn github">
                <FaGithub size={28} />
              </a>
              <a href="mailto:bhanusharmaa2004@gmail.com" className="icon-btn email">
                <FaEnvelope size={28} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Internships */}
      <section id="experience" className="section">
        <h2>Experience & Internships</h2>
        <div className="grid">
          <div className="card">
            <h3>JCB India Ltd.</h3>
            <p>
              Improved operational efficiency by analyzing data trends. Used
              <strong> Excel, SQL, and Python</strong> to track machine
              performance. Identified bottlenecks and supported optimized
              decision-making.
            </p>
          </div>
          <div className="card">
            <h3>Escorts Kubota</h3>
            <p>
              Hands-on experience in <strong>automation and manufacturing
              analysis</strong>. Collected and processed data to evaluate
              machinery efficiency, contributing to data-driven production
              improvements.
            </p>
          </div>
          <div className="card">
            <h3>Prasuta Ventures</h3>
            <p>
              Contributed to smooth project execution through
              <strong> problem-solving, resource allocation</strong>, and
              adaptability in a fast-paced startup environment.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Highlighted Projects</h2>
        <div className="grid">
          <div className="card">
            <h3>Vehicle Dynamics Mini-Project</h3>
            <p>
              Modeled and analyzed a simplified <strong>quarter-car suspension</strong>,
              validated results with experimental measurements, and presented
              optimization recommendations.
            </p>
            <p><em>MATLAB | Simulation | Report Writing</em></p>
          </div>
          <div className="card">
            <h3>AI-Powered Chatbot</h3>
            <p>
              Developed a prototype for an <strong>AI-powered chatbot</strong>
              using natural language processing to assist students with course
              selection and academic planning.
            </p>
            <p><em>Python | NLTK | Machine Learning</em></p>
          </div>
        </div>

        <h2>GitHub Projects</h2>
        <div className="grid">
          {repos.length > 0 ? (
            repos.map((repo) => (
              <div className="card" key={repo.id}>
                <h3>{repo.name}</h3>
                <p>{repo.description || "No description provided."}</p>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
              </div>
            ))
          ) : (
            <p>Loading repositories...</p>
          )}
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="section">
        <h2>Certificates</h2>
        <div className="grid">
          <div className="card">
            <h3>Foundations of Project Management</h3>
            <p>
              Learned the <strong>project lifecycle</strong> from planning to
              delivery in a financial context at J.P. Morgan Chase.
            </p>
          </div>
          <div className="card">
            <h3>Strategy Consulting Virtual Experience</h3>
            <p>
              Strengthened <strong>analytical and strategic thinking</strong> with
              Accenture. Applied business problem-solving frameworks to real-world
              consulting challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills & Tools</h2>
        <div className="grid">
          <div className="card">
            <h3>Analytical & Business Tools</h3>
            <ul>
              <li>Excel (PivotTables, VLOOKUP)</li>
              <li>SQL (MySQL)</li>
              <li>Python (NumPy, Pandas, Matplotlib)</li>
              <li>Tableau</li>
            </ul>
          </div>
          <div className="card">
            <h3>Soft Skills</h3>
            <ul>
              <li>Project Management</li>
              <li>Strategic Thinking</li>
              <li>Leadership & Team Management</li>
              <li>Decision-Making & Problem-Solving</li>
            </ul>
          </div>
          <div className="card">
            <h3>Software & Tools</h3>
            <ul>
              <li>AutoCAD</li>
              <li>Figma</li>
              <li>GitHub</li>
              <li>Canva</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Bhanu Sharma | Built with React & CSS</p>
      </footer>
    </div>
  );
}

export default App;
