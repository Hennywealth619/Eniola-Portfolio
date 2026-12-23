function App() {
  return (
    <>
      <header>
        <nav>
          <div className="logo">
            ADEBOWALE <span>ENIOLA.</span>
          </div>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#expertise">What I Do</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* HOME SECTION */}
        <section id="home" className="hero">
          <div className="hero-layout">
            <div className="hero-content">
              <p className="intro">WELCOME TO MY PERSONAL SPACE</p>

              <h1>
                Building Ideas.
                <br />
                Creating <span>Impact.</span>
              </h1>

              <p className="hero-description">
                I am Adebowale Eniola — a technology enthusiast,
                entrepreneur, researcher and aspiring agripreneur
                passionate about innovation, business development
                and sustainable growth.
              </p>

              <div className="hero-buttons">
                <a href="#about" className="primary-button">
                  Discover My Journey
                </a>

                <a href="#contact" className="secondary-button">
                  Get In Touch
                </a>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="/Image/eniola-profile.jpg"
                alt="Adebowale Eniola"
              />
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="about-section">
          <div className="about-container">
            <div className="about-heading">
              <p className="section-label">GET TO KNOW ME</p>
              <h2>About <span>Me</span></h2>
            </div>

            <div className="about-content">
              <div className="about-text">
                <h3>Hello, I'm Adebowale Eniola.</h3>

                <p>
                  I am a technology enthusiast, entrepreneur,
                  researcher and aspiring agripreneur with a
                  passion for innovation, learning and creating
                  meaningful impact.
                </p>

                <p>
                  My journey brings together different interests:
                  technology and software development, data
                  science, entrepreneurship, academic research
                  and agriculture. I believe these fields offer
                  exciting opportunities to solve problems,
                  create value and contribute to sustainable
                  development.
                </p>

                <p>
                  Beyond professional development, I value
                  leadership, continuous learning and the
                  opportunity to turn ideas into practical
                  solutions. I am committed to growing my skills,
                  building meaningful projects and creating
                  businesses that make a difference.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERTISE SECTION */}
        <section id="expertise" className="expertise-section">
          <div className="expertise-container">
            <div className="expertise-heading">
              <p className="section-label">MY PROFESSIONAL INTERESTS</p>
              <h2>What I <span>Do</span></h2>
              <p>
                Exploring ideas, developing skills and creating
                opportunities across different fields.
              </p>
            </div>

            <div className="expertise-grid">
              <div className="expertise-card">
                <h3>Technology & Software Development</h3>
                <p>
                  Exploring software development and building
                  digital solutions through programming and
                  modern web technologies.
                </p>
              </div>

              <div className="expertise-card">
                <h3>Data Science & Analytics</h3>
                <p>
                  Proficient in Python and analytical thinking,
                  while actively expanding skills in data science
                  and data analysis to transform complex data
                  into meaningful insights.
                </p>
              </div>

              <div className="expertise-card">
                <h3>Entrepreneurship & Business</h3>
                <p>
                  Building and developing business ventures
                  through Wealth Research Hub and Wealth
                  Laundry Service.
                </p>
              </div>

              <div className="expertise-card">
                <h3>Agriculture & Agribusiness</h3>
                <p>
                  Exploring sustainable agriculture,
                  livestock production and opportunities
                  within the agribusiness sector.
                </p>
              </div>

              <div className="expertise-card">
                <h3>Research & Academics</h3>
                <p>
                  Engaging in academic research, scientific
                  writing and continuous learning, with
                  aspirations for advanced studies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="projects-section">
          <div className="projects-container">
            <div className="projects-heading">
              <p className="section-label">MY WORK & EXPERIENCE</p>
              <h2>Featured <span>Projects</span></h2>
              <p>
                A selection of my entrepreneurial activities,
                academic contributions and ongoing projects.
              </p>
            </div>

            <div className="projects-grid">
              <div className="project-card">
                <p className="project-category">
                  RESEARCH & ENTREPRENEURSHIP
                </p>
                <h3>Wealth Research Hub</h3>
                <p>
                  A research support platform focused on academic
                  project guidance, data analysis and research
                  development.
                </p>
                <span className="project-status">Published · Live</span>
                <a
                  href="https://hennywealth619-hello-hub.wealthresearchhub619.workers.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Website →
                </a>
              </div>

              <div className="project-card">
                <p className="project-category">ENTREPRENEURSHIP</p>
                <h3>Wealth Laundry Service</h3>
                <p>
                  An entrepreneurial venture providing laundry
                  services with a focus on quality, convenience
                  and timely delivery.
                </p>
                <span className="project-status">Business Venture</span>
                <a
                  href="https://wa.me/message/ONUDDQNGARK4P1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact Us on WhatsApp →
                </a>
              </div>

              <div className="project-card">
                <p className="project-category">ACADEMIC RESEARCH</p>
                <h3>Research & Publications</h3>
                <p>
                  My published academic research, reflecting my
                  interest in scientific inquiry, knowledge
                  development and scholarly contributions.
                </p>
                <span className="project-status">Published Research</span>
                <a
                  href="https://journalajrcs.com/index.php/AJRCS/article/view/443"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Published Work →
                </a>
              </div>

              <div className="project-card">
                <p className="project-category">SOFTWARE DEVELOPMENT</p>
                <h3>Python-Based CBT Application</h3>
                <p>
                  Developed a Computer-Based Test application using
                  Python to support online examinations and automated
                  assessment. The application features multiple-choice
                  questions, automatic score calculation, examination
                  timing and result storage.
                </p>
                <span className="project-status">
                  Completed Project · Live
                </span>
                <a
                  href="https://gns-101-cbt-ahfkgne4yg8mhvnuuyxxes.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Application →
                </a>
              </div>

              <div className="project-card">
                <p className="project-category">TECHNOLOGY</p>
                <h3>Personal Portfolio</h3>
                <p>
                  This portfolio website documents my professional
                  journey, skills, interests and projects as I
                  continue developing my digital capabilities.
                </p>
                <span className="project-status">In Development</span>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="experience-section">
          <h2>My Experience & Education</h2>

          <div className="experience-list">
            <div className="experience-item">
              <span className="experience-date">CURRENT</span>
              <h3>NYSC Corps Member</h3>
              <h4>Imeko-Afon, Ogun State</h4>
              <p>
                Currently serving as a National Youth Service Corps
                member in Imeko-Afon, Ogun State, contributing to
                community development and gaining valuable
                professional experience.
              </p>
            </div>

            <div className="experience-item">
              <span className="experience-date">
                MAR 2024 – PRESENT
              </span>
              <h3>Administrative Experience</h3>
              <h4>HOC</h4>
              <p>
                Supporting administrative operations, coordinating
                activities and contributing to the management of
                an organisation with approximately 80 workers.
              </p>
            </div>

            <div className="experience-item">
              <span className="experience-date">
                JUL 2023 – JAN 2024
              </span>
              <h3>Industrial Training</h3>
              <h4>Pomology Farms</h4>
              <p>
                Gained practical agricultural experience through
                industrial training, strengthening my understanding
                of agricultural practices and farm operations.
              </p>
            </div>

            <div className="experience-item">
              <span className="experience-date">2021 – 2024</span>
              <h3>Sports Director</h3>
              <h4>NACEPS</h4>
              <p>
                Provided leadership and supported sports activities,
                coordination and participation involving over
                410 participants.
              </p>
            </div>

            <div className="experience-item">
              <span className="experience-date">2019 – 2024</span>
              <h3>B.Sc. Crop and Environmental Protection</h3>
              <h4>
                Ladoke Akintola University of Technology (LAUTECH)
              </h4>
              <p>
                Completed an undergraduate degree, developing
                a strong academic foundation in crop science,
                environmental protection and agriculture.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact-section">
          <div className="contact-container">
            <h2>Get In Touch</h2>

            <div className="contact-details">
              <a
                href="https://wa.me/message/ONUDDQNGARK4P1"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button"
              >
                WhatsApp Me →
              </a>

              <a
                href="mailto:adebowaleeniola619@gmail.com"
                className="contact-button email-button"
              >
                Send Me an Email →
              </a>

              <a
                href="https://www.linkedin.com/in/adebowale-eniola-b7a739242/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button linkedin-button"
              >
                Connect on LinkedIn →
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            ADEBOWALE <span>ENIOLA.</span>
          </div>

          <p>
            Technology | Entrepreneurship | Research | Agriculture
          </p>

          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/adebowale-eniola-b7a739242/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://wa.me/message/ONUDDQNGARK4P1"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>

            <a href="mailto:adebowaleeniola619@gmail.com">
              Email
            </a>
          </div>

          <div className="footer-bottom">
            © {new Date().getFullYear()} Adebowale Eniola. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;