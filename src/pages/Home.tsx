
import profilePhoto from '../assets/profile/nur-profile.jpg'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Workflow,
  BrainCircuit,
} from 'lucide-react'

import {
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa'

import {
  SiUpwork,
  SiThreads,
  SiDiscord,
} from 'react-icons/si'

import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/jamkhalid/',
    icon: FaLinkedin,
    color: '#0A66C2',
  },
  {
    name: 'Upwork',
    url: 'https://www.upwork.com/freelancers/~01f51b90f5bf33965f',
    icon: SiUpwork,
    color: '#14A800',
  },
  {
    name: 'Threads',
    url: 'https://www.threads.com/@builtbynuur',
    icon: SiThreads,
    color: '#000000',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/639090168260',
    icon: FaWhatsapp,
    color: '#25D366',
  },
  {
    name: 'Discord',
    url: 'https://discord.com/users/1542521869817745540',
    icon: SiDiscord,
    color: '#5865F2',
  },
]

const emailLink =
  'mailto:sjamerahkhalid@gmail.com?subject=Project%20Inquiry'

const whatsappLink =
  'https://wa.me/639090168260?text=Hello%20Nur!%20I%27d%20like%20to%20discuss%20a%20project.'

function Home() {
  const location = useLocation()

  useEffect(() => {
    const section = location.state?.scrollTo

    if (!section) return

    const timer = window.setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth',
      })

      window.history.replaceState({}, document.title)
    }, 100)

    return () => window.clearTimeout(timer)
  }, [location])

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-layout">

          {/* HERO CONTENT */}
          <div className="hero-content">
            <span className="eyebrow">
              WEB DEVELOPMENT · AUTOMATION · AI
            </span>

            <h1>
              Thoughtful technology.
              <br />
              <span>Practical solutions.</span>
            </h1>

            <p>
              I build digital applications, business systems, and
              AI-powered workflows that help make everyday work
              simpler, smarter, and more efficient.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="text-button">
                Get to know me
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-note-dot"></span>
              Turning ideas into practical digital solutions.
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hero-visual">

            <div className="hero-visual-heading">
              <span>WHAT I BUILD</span>
              <span>01 — 03</span>
            </div>

            <div className="hero-visual-items">

              <a href="#project-01" className="hero-visual-item">
                <div className="hero-icon">
                  <Code2 size={22} />
                </div>

                <div>
                  <h3>Web Applications</h3>
                  <p>Functional digital experiences</p>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <a href="#project-02" className="hero-visual-item">
                <div className="hero-icon">
                  <Workflow size={22} />
                </div>

                <div>
                  <h3>Business Systems</h3>
                  <p>Streamlined processes and workflows</p>
                </div>

                <ArrowUpRight size={17} />
              </a>

              <a href="#project-03" className="hero-visual-item">
                <div className="hero-icon">
                  <BrainCircuit size={22} />
                </div>

                <div>
                  <h3>AI & Automation</h3>
                  <p>Intelligent workflow solutions</p>
                </div>

                <ArrowUpRight size={17} />
              </a>

            </div>

            <div className="hero-visual-footer">
              <span>CURIOUS BY NATURE.</span>
              <span>BUILT WITH PURPOSE.</span>
            </div>

          </div>
          {/* END HERO VISUAL */}

          <a href="#about" className="scroll-indicator">
            <ArrowDown size={16} />
            <span>SCROLL TO EXPLORE</span>
          </a>

        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <p>
          Bridging technology, creativity, and problem-solving to build
          meaningful digital solutions.
        </p>
      </section>

      {/* ABOUT SECTION */}
      <Reveal>
        <section id="about" className="about-section">
          <div className="about-heading">
            <span className="eyebrow">A LITTLE ABOUT ME</span>

            <h2>
              Technology is my foundation.
              <br />
              <span>Problem-solving is my approach.</span>
            </h2>
          </div>

          <div className="about-layout about-layout-with-photo">
            <div className="about-photo">
              <img
                src={profilePhoto}
                alt="Portrait of Nur, developer behind BuiltbyNur"
              />

              <div className="about-photo-caption">
                <span>BUILT BY NUR</span>
                <span>Curious by nature. Built with purpose.</span>
              </div>
            </div>

            <div className="about-copy">
              <div className="about-introduction">
                <p>
                  Hi, I'm <strong>Jam Khalid</strong>, though I go by Nur
                  online. I'm a Computer Science graduate with experience
                  across IT, digital operations, and business processes.
                  Over time, my curiosity has led me deeper into building
                  applications, connecting systems, and exploring how
                  technology can solve practical problems.
                </p>

                <p>
                  I enjoy learning by building, working through technical
                  challenges, and turning ideas and requirements into
                  functional digital solutions.
                </p>

                <a href="#projects" className="about-link">
                  Explore my work <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="about-details">
                <div className="about-detail">
                  <span>01</span>
                  <div>
                    <h3>My Foundation</h3>
                    <p>
                      Computer Science, IT experience, and a
                      problem-solving mindset.
                    </p>
                  </div>
                </div>

                <div className="about-detail">
                  <span>02</span>
                  <div>
                    <h3>My Focus</h3>
                    <p>
                      Web application development, business systems,
                      and AI-powered automation.
                    </p>
                  </div>
                </div>

                <div className="about-detail">
                  <span>03</span>
                  <div>
                    <h3>My Approach</h3>
                    <p>
                      Continuous learning, thoughtful implementation,
                      and practical solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SOCIAL LINKS */}
          <div className="about-socials">
            {socialLinks.map((social) => {
              const SocialIcon = social.icon

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  style={{ color: social.color }}
                >
                  <SocialIcon size={21} />
                </a>
              )
            })}
          </div>
        </section>
      </Reveal>

      {/* PROJECTS SECTION */}
      <section id="projects" className="projects-section">
        <div className="section-heading">
          <span className="eyebrow">SELECTED WORK</span>

          <h2>
            Projects & <span>experiences.</span>
          </h2>

          <p>
            A collection of applications, workflows, and systems
            I've worked on and learned from.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              id={`project-${project.number}`}
              className="project-anchor"
              key={project.number}
            >
              <Reveal delay={index * 120}>
                <ProjectCard {...project} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section">
        <span className="eyebrow">HAVE A PROJECT IN MIND?</span>

        <h2>
          Let's create something <span>meaningful.</span>
        </h2>

        <p>
          I'm always interested in meaningful conversations,
          learning opportunities, and thoughtful collaborations.
        </p>

        <div className="contact-actions">
          <a href={emailLink} className="primary-button">
            Get in touch <ArrowUpRight size={17} />
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-button"
          >
            Let's talk on WhatsApp <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </main>
  )
}

export default Home
