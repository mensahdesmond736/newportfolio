import React, { useState, useEffect } from 'react'
import './App.css'
import profile from './assets/profile.jpg'
import { design } from './Data/design'
import { dev } from './Data/dev'
import resume from './assets/Desmond_Mensah_CV.pdf'
import { FaEnvelope, FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import Navbar from './Navbar'
import Footer from './Footer'
import { useForm, ValidationError } from '@formspree/react'

const App = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);

  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
      return storedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      localStorage.setItem('theme', theme); // Save theme to local storage
      const newTheme = e.matches ? 'dark' : 'light';
      setTheme(newTheme);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () =>
      mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  //scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const displayedDesigns = showAll ? design : design.slice(0, 3);

  //contact form
  const [state, handleSubmit, resetForm] = useForm("xykojwpv");

  useEffect(() => {
    if (state.succeeded) {
      alert("Thanks for reaching out! Desmond will get back to you as soon as possible.");
      resetForm(); // Reset the form fields after successful submission
    }
  }, [state.succeeded, resetForm]);


  return (
    <>
    <Navbar theme={theme} toggleTheme={toggleTheme} />
    <section className="home reveal" id="home">
      <h1>DESMOND DJAMGBA MENSAH</h1>
      <p>Graphic Designer | Web Developer | Computing Facilitator</p>
      
      <div className="profile">
        <img src={profile} alt="My profile" className='profile-pic'/>
      </div>
    </section>

    <section className="about reveal">
      <h3>About <span className="blue-text">Me</span></h3>
      <div className="title-underline"></div>
      <div className='about-grid'>
        <div className="about-card">
          <div className="card-accent">
            <h4>Design</h4>
              <p>
              As a <strong>Graphic Designer</strong>, I specialize in a clean, modern aesthetic. Using <strong>Photoshop</strong>, I transform ideas into high-white-space interfaces that are professional and easy to navigate. I believe that good design makes technology feel simple.
            </p>
          </div>
        </div>
      </div>
      <div className='about-grid'>
        <div className="about-card">
          <div className="card-accent">
            <h4>Development</h4>
              <p>
                I am a <strong>Web Developer</strong> focused on building fast, functional web applications with <strong>JavaScript and React</strong>. I enjoy solving complex logic problems, and building real-time systems.
              </p>
          </div>
        </div>
      </div>
      <div className='about-grid'>
        <div className="about-card">
          <div className="card-accent">
            <h4>Education</h4>
              <p>
                I am a <strong>Computing Facilitator</strong>. I have the passion of helping students love computing and technology and preparing them for a future tech careers or a tech-driven future.
              </p>
          </div>
        </div>
      </div>
    </section>

    <section className="skills reveal" id="skills">
      <div className="skills-grid">
        <h3>Skills & <span className="blue-text">Tools</span></h3>
        <div className="title-underline"></div>

        <div className="skills-container">
          <div className="skills-column">
            <h3>Technical Skills</h3>
            <div className="tags-container">
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">Graphic Designing</span>
            </div>
          </div>
        </div>
      </div>
      <div className="skills-container">
          <div className="skills-column">
            <h3>Professional Tools</h3>
            <div className="tags-container">
              <span className="skill-tag">Git/Github</span>
              <span className="skill-tag">Vercel</span>
              <span className="skill-tag">Visual Studio Code</span>
              <span className="skill-tag">Firebase</span>
              <span className="skill-tag">Microsoft Suite</span>
              <span className="skill-tag">Adobe Photoshop</span>
              <span className="skill-tag">Figma</span>
            </div>
          </div>
        </div>
    </section>

    <section className="resume reveal">
      <h3>Resume</h3>
      <div className="title-underline"></div>

      <div className="resume-display">
        <div className="resume-block">
          <h3>Professional Summary</h3>
          <p>Dedicated <strong>Web Developer</strong> and <strong>Graphic Designer</strong> with a focus on creating clean, high-impact digital experiences. Expertise in <strong>Web Development</strong> and <strong>Adobe Photoshop</strong> allows me to bridge between creative visual design and complex technical logic. As a <strong>Computing Facilitator</strong>, I am passionate about simplifying technology for others and building practical tools to solve real-world challenges.</p>
        </div>
        <div className="resume-block">
          <h3>Work Experience</h3>
          <div className="experience-item">
            <h4>Web Developer | Freelance</h4>
            <span className="date">2026 - Present</span>
            <ul>
              <li>Creating applications to solve real-world projects.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h4>Computing Facilitator | Royal Academy</h4>
            <span className="date">2026 - Present</span>
            <ul>
              <li>Established a private ICT training hub to provide intensive training in <strong>Computing</strong> for students aged 7 and above.</li>
              <li>Managing the academy's official operations, including students admissions, curriculum development, and technical facility management.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h4>Project & Operations Intern | Simpliexpand</h4>
            <span className="date">2024 - Present</span>
            <ul>
              <li>Collaborated on digital project tasks and team deliverables, coordinating workflows and progress tracking through Asana and Slack.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h4>Computing Facilitator | New Glory International School</h4>
            <span className="date">2024 - Present</span>
            <ul>
              <li>Leading ICT instruction for students based on the <strong>GES Curriculum</strong>, focusing on both theoretical and practical technology skills.</li>
              <li>Simplfying complex computing concepts to help students master hardware and sofware logic.</li>
              <li>Preparing the next generation of tech talent through hands-on classroom activities and digital literacy programs.</li>
              <li>Managing technical infrastructure, school databases and digital report card systems.</li>
              <li>Design official school flyers, promotion materials and digital visual assets.</li>
            </ul>
          </div>
          <div className="experience-item">
            <h4>Graphic Designer | Freelance</h4>
            <span className="date">2024 - Present</span>
            <ul>
              <li>Designing clean, modern visual identites and high-white-space digital interfaces for various clients.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="education-section">
        <h3>Education</h3>
        <div className="edu-grid">
          <div className="edu-card">
            <div className="dot"></div>
            <h4>BSc Computer Science</h4>
            <span className="edu-date">2026-2028</span>
            <p>Ghana Communication Technology University. Focusing on software development, database architecture, Artificial Intelligence and human-computer interaction.
            </p>
          </div>
          <div className="edu-card">
            <div className="dot"></div>
            <h4>Diploma in Computer Science</h4>
            <span className="edu-date">2025-2026</span>
            <p>Ghana Communication Technology University. Focusing on programming, software methodologies, and computing fundamentals.
            </p>
          </div>
          <div className="edu-card">
            <div className="dot"></div>
            <h4>WASSCE - General Science</h4>
            <span className="edu-date">2022-2024</span>
            <p>Okuapemman School. Electives: Physics, Chemistry, Biology, and Elective Mathematics.
            </p>
          </div>
        </div>
      </div>
      <div className="download-container">
        <a href={resume} className='download-btn'>Download My Resume</a>
      </div>
    </section>

    <section className="project reveal" id="project">
      <h3>Projects</h3>
      <h3>Design Projects</h3>
      <div className="design-project">
        {displayedDesigns.map((item) => (
          <div className="design-card" key={item.id}
            onClick={() => setSelectedImg(item.img)}>
            <img src={item.img} alt={item.name} />
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <div className="download-container">
        <button className="download-btn" onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "View More Work"}</button>
      </div>

      {selectedImg && (
      <div className="lightbox-overlay" onClick={() => setSelectedImg(null)}>
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button type='button' className='close-btn' onClick={() => setSelectedImg(null)}>&times;</button>
          <img src={selectedImg} alt="Preview" />
          <span className="close-btn">&times;</span>
        </div>
      </div>
      )}

      <div className="dev-project">
      <h3>Development Projects</h3>
        <div className="projects-grid">
          {dev.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-image">
                <img src={project.img} alt={project.title} />
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.tech}</p>
                <p>{project.description}</p>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    View Project
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="contact reveal" id="contact">
      
      <div className="contact-info-side">
        <h3>Contact Me</h3>
        <p>Phone: +233 59 650 1199</p>
        <p>Email: mensahdesmond736@gmail.com</p>
      
      <div className="contact-links">
        <a href="mailto:mensahdesmond736@gmail.com" aria-label='Email'><FaEnvelope /></a>
        <a href="https://github.com/mensahdesmond736" aria-label='Github'><FaGithub /></a>
        <a href="https://linkedin.com/in/desmond-mensah-28a75736a" aria-label='LinkedIn'><FaLinkedin /></a> 
        <a href="https://facebook.com/profile.php?id=100043634483162" aria-label='Facebook'><FaFacebook /></a>
        <a href="https://wa.me/233596501199" aria-label='WhatsApp'><FaWhatsapp /></a>
      </div><br />

      <h3>Get in Touch</h3>
      <p>Currently open to new projects and collaborations.</p>
      </div> 
      <form className="studio-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input type="text" id="name" name="name" placeholder="Name" required/>
            <ValidationError prefix="Name" field="name" errors={state.errors} />
          </div> 
          <div className="input-group">
            <input type="email" id="email" name='email' placeholder="Email" required/>
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>
          <div className="input-group">
            <textarea id="message" name='message' placeholder="Tell me about your project" rows="4" required></textarea>
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </div>
          <button type="submit" className="submit-btn" disabled={state.submitting}>
            {state.submitting ? "Sending..." : "Send Message"}
          </button>
        </form> 
      
    </section>
    <Footer />
    </>
  );
};

export default App