
import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Database,
  FlaskConical,
  Workflow,
  LockKeyhole,
  Monitor,
  CodeXml,
  Image,
  Server,
  GitBranch,
  ShieldCheck,
} from 'lucide-react'
import Reveal from '../components/Reveal'
import requestFormImage from '../assets/workforce-platform/request-form.png'
import dashboardImage from '../assets/workforce-platform/dashboard.png'
import enquiriesProposalsImage from '../assets/workforce-platform/enquiries-proposals.png'
import profileSettingsImage from '../assets/workforce-platform/profile-settings.png'
import propertyManagementImage from '../assets/workforce-platform/property-management.png'

import {
  SiReact,
  SiTypescript,
  SiVite,
  SiSupabase,
  SiPostgresql,
  SiVitest,
  SiGit,
  SiAnthropic,
} from 'react-icons/si'

const contributions = [
  {
    number: '01',
    icon: Code2,
    title: 'Frontend implementation',
    description:
      'Translated existing interface designs and project requirements into functional application screens using React, TypeScript, and Vite.',
  },
  {
    number: '02',
    icon: LockKeyhole,
    title: 'Authentication and access control',
    description:
      'Worked on account registration, email confirmation, sign-in, password recovery, session handling, and protected landlord routes.',
  },
  {
    number: '03',
    icon: Database,
    title: 'Database integration and security',
    description:
      'Worked with Supabase and PostgreSQL on database migrations, Row Level Security, access permissions, validation triggers, and server-side functions.',
  },
  {
    number: '04',
    icon: Image,
    title: 'Property and photo management',
    description:
      'Contributed to property listing features and private photo management, including uploads, deletion, reordering, signed URLs, and Supabase Edge Functions.',
  },
  {
    number: '05',
    icon: FlaskConical,
    title: 'Testing and quality assurance',
    description:
      'Used automated frontend and database tests, TypeScript checks, linting, and production builds to check application behavior and implementation quality.',
  },
]

const technologies = [
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Vite', icon: SiVite },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Vitest', icon: SiVitest },
]

const developmentTools = [
  { name: 'Visual Studio Code', icon: CodeXml },
  { name: 'Claude Code', icon: SiAnthropic },
  { name: 'Claude Design', icon: SiAnthropic },
  { name: 'Git', icon: SiGit },
  { name: 'GitHub', icon: GitBranch },
]

function ZoomableImage({
  src,
  alt,
  loading = 'lazy',
  frameClassName = '',
}: {
  src: string
  alt: string
  loading?: 'eager' | 'lazy'
  frameClassName?: string
}) {
  return (
    <div className={`interim-v2-image-frame ${frameClassName}`}>
      <img src={src} alt={alt} loading={loading} />
    </div>
  )
}

function InterimStays() {
  return (
    <main className="case-study interim-v2-brand">
      {/* HERO */}
      <section className="case-study-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <span className="eyebrow">WEB APPLICATION DEVELOPMENT</span>

        <h1>
          Workforce Accommodation <span>Platform</span>
        </h1>

        <p className="case-study-intro">
          Contributing to a workforce accommodation application through
          frontend implementation, authentication, database integration,
          and application security.
        </p>

        <div className="case-study-meta">
          <div>
            <span>MY ROLE</span>
            <p>Technical Intern</p>
          </div>
          <div>
            <span>ORGANIZATION</span>
            <p>LaunchRX</p>
          </div>
          <div>
            <span>CLIENT</span>
            <p>Confidential Client</p>
          </div>
          <div>
            <span>PROJECT PERIOD</span>
            <p>October–December 2026</p>
          </div>
        </div>
      </section>

      {/* FEATURED APPLICATION PREVIEW */}
      <Reveal>
        <section
          className="case-study-section interim-v2-featured"
          aria-label="Featured application screenshot"
        >
          <ZoomableImage
            src={dashboardImage}
            alt="An anonymized landlord dashboard showing enquiry management, proposals, property information, and setup progress"
            loading="eager"
            frameClassName="interim-v2-featured-frame"
          />
          <p className="interim-v2-image-caption">
            Application dashboard · Property management interface
          </p>
        </section>
      </Reveal>

      {/* PROJECT OVERVIEW */}
      <Reveal>
        <section className="case-study-section">
          <span className="eyebrow">01 — PROJECT OVERVIEW</span>

          <h2>
            From existing designs to a
            <span> functional application.</span>
          </h2>

          <p>
            This workforce accommodation platform is designed to support
            accommodation requests, landlord property management, and
            proposal handling through a connected web application.
          </p>

          <p>
            As part of my internship work with LaunchRX, I contributed to
            assigned features using existing interface designs, project
            specifications, and development requirements.
          </p>

          <div className="case-study-highlight">
            <div className="case-study-highlight-icon">
              <Monitor size={22} />
            </div>
            <div>
              <h3>The development focus</h3>
              <p>
                Connecting user interfaces, authentication, database
                functionality, and security into a cohesive application
                experience.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* DEVELOPMENT CHALLENGE */}
      <section className="case-study-section">
        <span className="eyebrow">02 — THE DEVELOPMENT CHALLENGE</span>

        <h2>
          Making different parts of an application
          <span> work together.</span>
        </h2>

        <p>
          Building an application involves more than recreating screens.
          Interfaces need to communicate with the database, respect user
          permissions, and respond appropriately to different application
          states.
        </p>

        <p>
          A key part of my assigned work was implementing features while
          maintaining consistency between the frontend, authentication
          flows, database structure, and security requirements.
        </p>
      </section>

      {/* CONTRIBUTIONS */}
      <section className="case-study-section">
        <span className="eyebrow">03 — MY CONTRIBUTIONS</span>

        <h2>What I worked on.</h2>

        <div className="case-study-contributions">
          {contributions.map((item) => {
            const Icon = item.icon

            return (
              <article className="case-study-contribution" key={item.number}>
                <div className="case-study-contribution-top">
                  <span>{item.number}</span>
                  <Icon size={21} strokeWidth={1.5} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      {/* APPLICATION FUNCTIONALITY */}
      <section className="case-study-section">
        <span className="eyebrow">04 — APPLICATION FUNCTIONALITY</span>

        <h2>
          Supporting the
          <span> application experience.</span>
        </h2>

        <p>
          My assigned development work covered different parts of the
          application, from the public enquiry journey to landlord-facing
          features and backend functionality.
        </p>

        <div className="case-study-feature-list">
          <article>
            <div className="case-study-feature-icon">
              <Monitor size={20} />
            </div>
            <div>
              <h3>Landlord portal</h3>
              <p>
                Worked on landlord-facing interfaces and portal
                functionality, including authentication, profile management,
                property information, and related workflows.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <Workflow size={20} />
            </div>
            <div>
              <h3>Property management</h3>
              <p>
                Contributed to structured property information, listing
                functionality, and landlord photo management, including
                upload, deletion, and photo reordering.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3>Public enquiry journey</h3>
              <p>
                Worked on an anonymous accommodation enquiry submission
                flow with server-side validation and honeypot protection.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <Server size={20} />
            </div>
            <div>
              <h3>Backend functionality</h3>
              <p>
                Worked with database functions, access policies, migrations,
                and Edge Functions to support application operations.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* LANDLORD EXPERIENCE GALLERY */}
      <Reveal>
        <section className="case-study-section interim-v2-gallery-section">
          <span className="eyebrow">05 — SELECTED APPLICATION SCREENS</span>

          <h2>
            Inside the <span>landlord experience.</span>
          </h2>

          <p>
            Selected screens illustrating enquiry handling, account
            settings, and property information within the landlord portal.
          </p>

          <div className="interim-v2-gallery">
            <figure className="interim-v2-gallery-item interim-v2-gallery-item-wide">
              <ZoomableImage
                src={enquiriesProposalsImage}
                alt="An anonymized enquiry management screen with request filters and status indicators"
              />
              <figcaption>
                <strong>Enquiries and proposals</strong>
                <span>
                  Reviewing accommodation requests and managing offer
                  workflows.
                </span>
              </figcaption>
            </figure>

            <figure className="interim-v2-gallery-item">
              <ZoomableImage
                src={profileSettingsImage}
                alt="An anonymized landlord profile and account settings screen"
              />
              <figcaption>
                <strong>Profile and account settings</strong>
                <span>
                  Managing business profile information and account settings.
                </span>
              </figcaption>
            </figure>

            <figure className="interim-v2-gallery-item">
              <ZoomableImage
                src={propertyManagementImage}
                alt="An anonymized property management screen showing listing details and property images"
              />
              <figcaption>
                <strong>Property management</strong>
                <span>
                  Reviewing listing information, property images, and
                  completion status.
                </span>
              </figcaption>
            </figure>
          </div>
        </section>
      </Reveal>

      {/* PUBLIC REQUEST EXPERIENCE */}
      <section className="case-study-section interim-v2-request">
        <span className="eyebrow">06 — PUBLIC REQUEST EXPERIENCE</span>

        <h2>
          Making accommodation requests
          <span> straightforward.</span>
        </h2>

        <p>
          A streamlined public request journey designed to help contractor
          teams submit accommodation requirements through an accessible
          online form.
        </p>

        <figure className="interim-v2-request-preview">
          <ZoomableImage
            src={requestFormImage}
            alt="An anonymized public accommodation request form"
          />
          <figcaption>Public accommodation request interface</figcaption>
        </figure>
      </section>

      {/* TECHNOLOGIES AND TOOLS */}
      <section className="case-study-section">
        <span className="eyebrow">07 — TECHNOLOGIES & TOOLS</span>

        <h2>My development toolkit.</h2>

        <p>
          Technologies and tools used throughout the application
          development, implementation, and testing workflow.
        </p>

        <h3 className="technology-group-title">Technologies</h3>

        <div className="technology-grid">
          {technologies.map((technology) => {
            const Icon = technology.icon

            return (
              <div className="technology-item" key={technology.name}>
                <Icon />
                <span>{technology.name}</span>
              </div>
            )
          })}
        </div>

        <h3 className="technology-group-title">Development Tools</h3>

        <div className="technology-grid">
          {developmentTools.map((tool) => {
            const Icon = tool.icon

            return (
              <div className="technology-item" key={tool.name}>
                <Icon />
                <span>{tool.name}</span>
              </div>
            )
          })}
        </div>
      </section>

      {/* REFLECTION */}
      <section className="case-study-section case-study-reflection">
        <span className="eyebrow">08 — REFLECTION</span>

        <h2>
          A meaningful hands-on
          <span> learning experience.</span>
        </h2>

        <p>
          This project strengthened my understanding of how frontend
          development, authentication, database security, and testing come
          together in a real application development workflow.
        </p>

        <p>
          Working with unfamiliar technical concepts challenged me to become
          more resourceful, approach problems systematically, and grow more
          confident in navigating a complex codebase.
        </p>

        <p>
          Using AI-assisted development tools alongside traditional
          development practices helped me explore new approaches to
          implementation, debugging, and problem-solving.
        </p>

        <p>
          Most importantly, this experience reminded me that meaningful
          progress comes from learning, building, testing, and improving
          one step at a time.
        </p>
      </section>

      {/* CONFIDENTIALITY NOTE */}
      <section className="case-study-section">
        <p className="interim-v2-confidentiality-note">
          This case study presents selected contributions to a confidential
          client project. Certain names, branding, and identifying details
          have been generalized to respect confidentiality.
        </p>
      </section>

      {/* NEXT STEP */}
      <section className="case-study-next">
        <div>
          <p>Have a project in mind?</p>
          <h2>Let&apos;s create something meaningful.</h2>
        </div>

        <Link to="/#contact">
          Let&apos;s connect <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  )
}

export default InterimStays
