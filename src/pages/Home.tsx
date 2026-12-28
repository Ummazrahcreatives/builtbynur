
import profilePhoto from '../assets/profile/nur-profile.png'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Workflow,
  BrainCircuit,
  Bot,
} from 'lucide-react'

import {
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa'

import {
  SiUpwork,
  SiThreads,
  SiDiscord,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiVite,
  SiSupabase,
  SiPostgresql,
  SiN8N,
  SiMake,
  SiGooglegemini,
  SiAnthropic,
  SiGithub,
  SiGit,
  SiDocker,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import Reveal from '../components/Reveal'

const phrases = [
  'Practical solutions.',
  'Smarter business systems.',
  'Meaningful digital experiences.',
]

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

const technologies = [
  { name: 'React', icon: SiReact, category: 'Development' },
  { name: 'TypeScript', icon: SiTypescript, category: 'Development' },
  { name: 'JavaScript', icon: SiJavascript, category: 'Development' },
  { name: 'Vite', icon: SiVite, category: 'Development' },
  { name: 'Supabase', icon: SiSupabase, category: 'Development' },
  { name: 'PostgreSQL', icon: SiPostgresql, category: 'Development' },

  { name: 'GoHighLevel', icon: Workflow, category: 'Automation & AI' },
  { name: 'n8n', icon: SiN8N, category: 'Automation & AI' },
  { name: 'Make', icon: SiMake, category: 'Automation & AI' },
  { name: 'Gemini AI', icon: SiGooglegemini, category: 'Automation & AI' },
  { name: 'Claude AI', icon: SiAnthropic, category: 'Automation & AI' },
  { name: 'ChatGPT', icon: Bot, category: 'Automation & AI' },

  { name: 'GitHub', icon: SiGithub, category: 'Tools & Workspace' },
  { name: 'Git', icon: SiGit, category: 'Tools & Workspace' },
  { name: 'VS Code', icon: VscVscode, category: 'Tools & Workspace' },
  { name: 'Docker', icon: SiDocker, category: 'Tools & Workspace' },
]

function Home() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const location = useLocation()

  // HERO HEADLINE TYPING EFFECT
  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]
    const isComplete = !isDeleting && typedText === currentPhrase

    const typingSpeed = isComplete
      ? 1600
      : isDeleting
        ? 45
        : 90

    const timer = window.setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true)
      } else if (isDeleting) {
        if (typedText.length <= 1) {
          setTypedText('')
          setIsDeleting(false)
          setPhraseIndex(
            (previous) => (previous + 1) % phrases.length
          )
        } else {
          setTypedText(currentPhrase.slice(0, typedText.length - 1))
        }
      } else {
        setTypedText(currentPhrase.slice(0, typedText.length + 1))
      }
    }, typingSpeed)

    return () => window.clearTimeout(timer)
  }, [typedText, isDeleting, phraseIndex])

  // NAVIGATION TO PORTFOLIO SECTIONS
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
              DIGITAL APPLICATIONS · BUSINESS SYSTEMS · AI AUTOMATION
            </span>

            <h1>
              Thoughtful technology.
              <br />
              <span className="typing-headline">
                {typedText}
                <span className="typing-cursor">|</span>
              </span>
            </h1>

            <p>
              I work on digital applications, business systems, and AI-powered workflows, exploring practical ways to make everyday work simpler, smarter, and more efficient.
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
                  <h3>Digital Applications</h3>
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
                  <h3>AI Automation</h3>
                  <p>Practical automation and AI integrations</p>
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

      {/* HOW I CAN HELP */}
      <section id="services" className="services-section">
        <div className="services-heading">
          <span className="eyebrow">HOW I CAN HELP</span>

          <h2>
            Practical solutions for
            <br />
            <span>everyday challenges.</span>
          </h2>

          <p>
            From developing digital applications to connecting business tools, I enjoy exploring and building practical solutions that help simplify everyday tasks and business processes.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <div className="service-icon">
              <Code2 size={24} />
            </div>

            <span className="service-number">01 / DEVELOP</span>

            <h3>Websites & Web Applications</h3>

            <p>
            Websites and functional web applications designed to improve user experiences, organize information, and simplify everyday tasks.
    </p>
            <span className="service-examples">
              Websites · Web Apps · Database Integration
            </span>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <Workflow size={24} />
            </div>

            <span className="service-number">02 / ORGANIZE</span>

            <h3>CRM Setup & Lead Management</h3>

            <p>
              Organized CRM systems that help businesses capture inquiries, manage contacts, track leads, and create more structured follow-up processes.
            </p>

            <span className="service-examples">
              GoHighLevel · CRM Setup · Lead Management · Follow-up Systems
            </span>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <BrainCircuit size={24} />
            </div>

            <span className="service-number">03 / AUTOMATE</span>

            <h3>Workflow Automation & AI Integrations</h3>

            <p>
              Connected workflows and practical AI integrations that help reduce repetitive tasks, process information, and streamline business operations.
            </p>

            <span className="service-examples">
              n8n ·Make ·AI Integration · WorkflowAutomation
            </span>
          </article>
        </div>

        <div className="services-footer">
          <p>Not sure what your business needs?</p>
          <a href="#contact" className="about-link">
            Let's figure it out together <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* ABOUT SECTION */}

      
      {/* ABOUT SECTION */}
      <Reveal>
        <section id="about" className="about-section about-centered">

          <div className="about-centered-content">

            <span className="eyebrow">A LITTLE ABOUT ME</span>

            <h2 className="about-main-title">
              HI, I'M JAM KHALID.
            </h2>

            <p className="about-tagline">
              I enjoy turning ideas into practical digital solutions.
            </p>

            <div className="about-portrait">
              <img
                src={profilePhoto}
                alt="Portrait of Jam Khalid, the person behind BuiltbyNur"
              />
            </div>

            <p className="about-name">
              Jamerah Khalid <span>·</span> BuiltbyNur
            </p>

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
                    <SocialIcon size={20} />
                  </a>
                )
              })}
            </div>

            <div className="about-bio">
              <p>
                I'm a Computer Science graduate who enjoys turning
                ideas into practical digital solutions.
              </p>

              <p>
                I've worked across IT, digital operations, and business
                processes, and somewhere along the way, I discovered
                how much I enjoy building things that make work a
                little easier.
              </p>

              <p>
                These days, I'm exploring web development, automation,
                and AI — learning, experimenting, and creating along
                the way.
              </p>

              <p>
                I'm not here to make things complicated. I simply enjoy
                finding better ways to make things work.
              </p>
            </div>

            <a href="#projects" className="about-link">
              Explore my work <ArrowUpRight size={16} />
            </a>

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

       {/* TECHNOLOGY MARQUEE */}
      <section className="technology-marquee-section">
        <p className="technology-marquee-label">
          TOOLS THAT HELP BRING IDEAS TO LIFE
        </p>

        <div className="technology-marquee">
          <div className="technology-track">
            {[...technologies, ...technologies].map((tech, index) => {
              const TechIcon = tech.icon

              return (
                <div
                  className="marquee-item"
                  key={`${tech.name}-${index}`}
                  aria-hidden={index >= technologies.length}
                >
                  <TechIcon />
                  <span>{tech.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* TECHNICAL TOOLKIT */}
      <Reveal>
        <section id="toolkit" className="toolkit-section">
          <div className="section-heading">
            <span className="eyebrow">MY TECH STACK</span>
            <h2>
              Technical <span>toolkit.</span>
            </h2>
            <p>
              Technologies and tools I use to build applications,
              connect systems, and explore practical solutions.
            </p>
          </div>

          <div className="toolkit-groups">
            {['Development', 'Automation & AI', 'Tools & Workspace'].map(
              (category) => (
                <div className="toolkit-group" key={category}>
                  <h3>{category}</h3>

                  <div className="toolkit-grid">
                    {technologies
                      .filter((tech) => tech.category === category)
                      .map((tech) => {
                        const TechIcon = tech.icon

                        return (
                          <div className="toolkit-item" key={tech.name}>
                            <TechIcon />
                            <span>{tech.name}</span>
                          </div>
                        )
                      })}
                  </div>
                </div>
              )
            )}
          </div>
        </section>
      </Reveal>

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
