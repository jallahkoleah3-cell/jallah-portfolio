import Image from "next/image";

const skills = [
  {
    category: "Software Development",
    description:
      "Building functional, responsive and user-focused applications.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
  },
  {
    category: "Cybersecurity",
    description:
      "Learning to investigate, protect and secure digital systems.",
    technologies: [
      "Linux",
      "Network Security",
      "Wireshark",
      "System Hardening",
      "Security Analysis",
    ],
  },
  {
    category: "Tools & Workflow",
    description:
      "Tools that support development, collaboration and productivity.",
    technologies: ["Git", "GitHub", "VS Code", "Ubuntu", "Terminal"],
  },
];

const projects = [
  {
    number: "01",
    title: "Smart Budget Tracker",
    category: "Software Development",
    description:
      "A personal finance application designed to help users manage expenses, organize budgets and understand their spending.",
    technologies: ["JavaScript", "React", "Next.js"],
    status: "In Progress",
  },
  {
    number: "02",
    title: "School Fees Management System",
    category: "Software Development & Security",
    description:
      "A school payment management solution focused on accurate financial records, payment verification and fraud prevention.",
    technologies: ["Web Development", "Database", "Security"],
    status: "Planned",
  },
  {
    number: "03",
    title: "Network Infrastructure Laboratory",
    category: "Networking & Cybersecurity",
    description:
      "A practical networking laboratory exploring network configuration, IP addressing, VLANs and network troubleshooting.",
    technologies: ["Networking", "Linux", "Wireshark"],
    status: "Planned",
  },
  {
    number: "04",
    title: "Linux Server Hardening",
    category: "Cybersecurity",
    description:
      "A practical project exploring Linux server security, access control, firewall configuration and system monitoring.",
    technologies: ["Ubuntu Server", "SSH", "UFW"],
    status: "Planned",
  },
];

const statusStyles: Record<string, string> = {
  Planned: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  "In Progress": "bg-blue-400/10 text-blue-300 border-blue-400/20",
  Completed: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
};

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="site-header">
        <nav className="container nav-wrapper">
          <a href="#home" className="brand">
            JK<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="nav-button">
            Let&apos;s Connect <span>↗</span>
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Building. Learning. Growing.
            </div>

            <p className="eyebrow">HELLO, I&apos;M</p>

            <h1>
              Jallah
              <br />
              <span>Koleah.</span>
            </h1>

            <h2>
              Aspiring Software Developer
              <br />
              <span>& Cybersecurity Enthusiast.</span>
            </h2>

            <p className="hero-description">
              I am passionate about building practical software solutions,
              understanding how technology works, and learning how to protect
              digital systems from security threats.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <span>↗</span>
              </a>

              <a href="#about" className="secondary-button">
                More About Me
              </a>
            </div>

            <div className="hero-location">
              <span>⌖</span> Monrovia, Liberia · Open to remote opportunities
            </div>
          </div>

          {/* Professional Profile */}
          <div className="hero-visual profile-visual">
            <div className="profile-image-frame">
              <Image
                src="/jallah-profile.webp"
                alt="Jallah Koleah - Software Developer and Cybersecurity Enthusiast"
                fill
                priority
                sizes="(max-width: 850px) 85vw, 450px"
                className="profile-image"
              />


            </div>

            <div className="floating-label label-one">
              <span>⌘</span> Software Development
            </div>

            <div className="floating-label label-two">
              <span>◈</span> Cybersecurity
            </div>

            <div className="visual-glow"></div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line"></span>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>

            <h2>
              About <span>Me.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-intro">
              <h3>
                Curious about technology. Focused on creating meaningful
                solutions.
              </h3>
            </div>

            <div className="about-description">
              <p>
                I am an aspiring software developer from Liberia, currently
                developing my technical knowledge and practical experience in
                software development.
              </p>

              <p>
                My interests also extend to cybersecurity, where I am learning
                both defensive security and ethical offensive security. I
                believe that building technology and understanding how to
                protect it should go hand in hand.
              </p>

              <p>
                My goal is to grow into a skilled technology professional who
                can design, develop and secure useful digital solutions.
              </p>

              <a href="#contact" className="text-link">
                Let&apos;s work together <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section skills-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">MY LEARNING JOURNEY</p>
            <h2>
              Education & <span>Training.</span>
            </h2>
            <p className="section-description">
              Building my knowledge through academic studies and practical
              technical training.
            </p>
          </div>

          <div className="projects-grid">
            <article className="project-card">
              <p className="project-category">CURRENTLY STUDYING</p>
              <h3>BYU-Pathway Worldwide</h3>
              <p className="project-description">
                Software Development studies, building a foundation in
                programming, software engineering and technology.
              </p>
              <div className="technology-list">
                <span>Software Development</span>
                <span>Higher Education</span>
              </div>
            </article>

            <article className="project-card">
              <p className="project-category">2022</p>
              <h3>D. Twe Memorial High School</h3>
              <p className="project-description">
                Completed secondary education and earned a High School Diploma.
              </p>
              <div className="technology-list">
                <span>High School Diploma</span>
              </div>
            </article>

            <article className="project-card">
              <p className="project-category">2022</p>
              <h3>NovaWeb Development / MCSS</h3>
              <p className="project-description">
                Completed basic Python programming training and received a
                certificate.
              </p>
              <div className="technology-list">
                <span>Python</span>
                <span>Programming</span>
              </div>
            </article>

            <article className="project-card">
              <p className="project-category">TECHNICAL TRAINING</p>
              <h3>Additional Computer Training</h3>
              <p className="project-description">
                Basic Microsoft computer training at Dr. Forh&apos;s Vocational
                Training Center, alongside introductory Python programming
                studies through the University of the People.
              </p>
              <div className="technology-list">
                <span>Microsoft Office</span>
                <span>Python Fundamentals</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Experience & Leadership */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>

            <h2>
              Experience & <span>Leadership.</span>
            </h2>

            <p className="section-description">
              Experiences that have helped me develop leadership,
              communication, teamwork and problem-solving skills.
            </p>
          </div>

          <div className="projects-grid">

            {/* Jetro Web Development */}
            <article className="project-card">
              <p className="project-category">JUNE 2026 – PRESENT</p>

              <h3>Jetro Web Development</h3>

              <p className="project-category">Developer</p>

              <p className="project-description">
                Working with Jetro Web Development as a developer,
                contributing to software development activities and
                collaborating with other members to build practical
                technology solutions.
              </p>

              <div className="technology-list">
                <span>Software Development</span>
                <span>Problem-Solving</span>
                <span>Collaboration</span>
                <span>Teamwork</span>
              </div>
            </article>

            {/* Ma Juah Medical Clinic */}
            <article className="project-card">
              <p className="project-category">NOVEMBER – DECEMBER 2026</p>

              <h3>Ma Juah Medical Clinic</h3>

              <p className="project-category">
                Data Entry Clerk Intern
              </p>

              <p className="project-description">
                Completed an internship supporting data entry and
                administrative record management, with attention to
                accuracy, organization and proper handling of information.
              </p>

              <div className="technology-list">
                <span>Data Entry</span>
                <span>Record Management</span>
                <span>Accuracy</span>
                <span>Administration</span>
              </div>
            </article>

            {/* Missionary Service */}
            <article className="project-card">
              <p className="project-category">MARCH 2024 – APRIL 2026</p>

              <h3>Nigeria Owerri Mission</h3>

              <p className="project-category">
                Full-Time Missionary & Mission Leadership
              </p>

              <p className="project-description">
                Served as a full-time missionary in the Nigeria Owerri
                Mission, taking on progressive leadership responsibilities.
                Served as District Leader and Zone Leader, and spent six
                months as Assistant to the Mission President, supporting
                missionary coordination, communication, planning and
                organizational responsibilities.
              </p>

              <div className="technology-list">
                <span>District Leader</span>
                <span>Zone Leader</span>
                <span>Assistant to Mission President</span>
                <span>Leadership</span>
                <span>Communication</span>
                <span>Planning</span>
                <span>Teamwork</span>
              </div>
            </article>

            {/* Assistant Clerk */}
            <article className="project-card">
              <p className="project-category">2023 – 2024</p>

              <h3>Assistant Clerk</h3>

              <p className="project-category">
                Church Administrative Service
              </p>

              <p className="project-description">
                Served as an assistant clerk, supporting administrative
                responsibilities, organizational activities and record
                keeping.
              </p>

              <div className="technology-list">
                <span>Administration</span>
                <span>Record Keeping</span>
                <span>Organization</span>
              </div>
            </article>

            {/* Teacher Assistant */}
            <article className="project-card">
              <p className="project-category">EDUCATION SUPPORT</p>

              <h3>First Baptist School</h3>

              <p className="project-category">
                Teacher Assistant
              </p>

              <p className="project-description">
                Assisted with teaching activities at First Baptist School,
                supporting classroom learning, student engagement and
                educational activities.
              </p>

              <div className="technology-list">
                <span>Communication</span>
                <span>Teaching Support</span>
                <span>Teamwork</span>
                <span>Organization</span>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">WHAT I&apos;M DEVELOPING</p>

            <h2>
              Skills & <span>Interests.</span>
            </h2>

            <p className="section-description">
              Building a strong technical foundation through structured
              learning and hands-on practice.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.category}>
                <div className="card-number">
                  0{index + 1} <span>↗</span>
                </div>

                <h3>{skill.category}</h3>

                <p>{skill.description}</p>

                <div className="technology-list">
                  {skill.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">PRACTICAL EXPERIENCE</p>

            <h2>
              Selected <span>Projects.</span>
            </h2>

            <p className="section-description">
              Projects I am planning to develop as I strengthen my software
              development and cybersecurity skills.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>

                  <span
                    className={`project-status ${statusStyles[project.status]}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <span>Development roadmap</span>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </div>

          <p className="projects-note">
            Project statuses will be updated as development progresses.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact-section">
        <div className="container contact-container">
          <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>

          <h2>
            Let&apos;s build something
            <br />
            <span>meaningful together.</span>
          </h2>

          <p>
            I am interested in connecting with developers, technology
            professionals, employers and people working on meaningful ideas.
          </p>

          <a href="mailto:jallahkoleah3@gmail.com" className="primary-button">
            Get In Touch <span>↗</span>
          </a>

          <div className="social-links">
            <a
              href="https://github.com/jallahkoleah3-cell"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/jallah-koleah"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:jallahkoleah3@gmail.com">Email ↗</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="brand">
            JK<span>.</span>
          </a>

          <p>Designed & developed by Jallah Koleah.</p>

          <p>© 2026 All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}