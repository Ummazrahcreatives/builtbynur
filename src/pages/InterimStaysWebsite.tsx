
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Languages,
  Workflow,
  Mail,
  FileText,
  MessageCircle,
  Smartphone,
  CheckCircle2,
  ClipboardCheck,
  UserPlus,
  Send,
  Download,
} from 'lucide-react'
import Reveal from '../components/Reveal'

import guideRequestEnglish from '../assets/interim-stays-website/guide-request-english.webp'
import guideRequestPolish from '../assets/interim-stays-website/guide-request-polish.webp'
import guideEmailEnglish from '../assets/interim-stays-website/guide-email-english.webp'
import guideEmailPolish from '../assets/interim-stays-website/guide-email-polish.webp'

const contributions = [
  {
    number: '01',
    icon: Globe,
    title: 'Website updates and navigation',
    description:
      'Reviewed and updated website pages, primary enquiry buttons, navigation, footer links, and relevant website content.',
  },
  {
    number: '02',
    icon: Languages,
    title: 'Bilingual signup experience',
    description:
      'Configured separate English and Polish signup forms, contact tags, and corresponding confirmation pages.',
  },
  {
    number: '03',
    icon: Workflow,
    title: 'GoHighLevel automation',
    description:
      'Configured separate workflows to support language-specific digital resource delivery after signup.',
  },
  {
    number: '04',
    icon: Mail,
    title: 'Email setup and delivery',
    description:
      'Prepared email templates, uploaded PDF resources, configured download links, and updated relevant sender settings.',
  },
  {
    number: '05',
    icon: MessageCircle,
    title: 'Contact page and WhatsApp',
    description:
      'Published a contact page with a form, confirmation message, contact details, and a messaging option.',
  },
  {
    number: '06',
    icon: Smartphone,
    title: 'Responsive website review',
    description:
      'Reviewed desktop and mobile layouts, spacing, readability, image sizing, forms, and button usability.',
  },
]

const websitePages = [
  {
    name: 'Homepage',
    description: 'Reviewed website content, navigation, and primary calls to action.',
    status: 'Reviewed',
  },
  {
    name: 'Contact',
    description: 'Published a contact page with form fields and a messaging option.',
    status: 'Published',
  },
  {
    name: 'Service enquiry page',
    description: 'Reviewed the page and connected relevant calls to action to the enquiry pathway.',
    status: 'Linked and reviewed',
  },
  {
    name: 'Partner information',
    description: 'Reviewed page content and relevant partnership links.',
    status: 'Reviewed',
  },
  {
    name: 'Signup confirmation pages',
    description: 'Created separate confirmation pages for the language-specific signup journeys.',
    status: 'Created',
  },
  {
    name: 'Reviews',
    description: 'Added the Reviews page and reviewed its content and layout.',
    status: 'Added',
  },
]

const completedChecks = [
  'Language-specific signup forms',
  'Contact tagging and confirmation page redirection',
  'Delivery emails and resource download links',
  'Website navigation and primary calls to action',
  'Contact and messaging links',
  'Email configuration and sender settings',
]

const technologies = [
  'GoHighLevel',
  'Website Management',
  'Forms',
  'Email Templates',
  'Workflow Automation',
  'PDF Media Storage',
]

const projectTools = [
  'Website Builder',
  'Email Configuration',
  'Responsive Layout Review',
  'Workflow Configuration',
]

function InterimStaysWebsite() {
  return (
    <main className="case-study interim-brand">

      {/* HERO */}
      <section className="case-study-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <span className="eyebrow">
          WEBSITE & MARKETING AUTOMATION
        </span>

        <h1>
          Website Development <span>& CRM Automation</span>
        </h1>

        <p className="case-study-intro">
          Bilingual lead capture and automated resource delivery.
          Contributing to website improvements and GoHighLevel
          implementation through forms, contact tagging, email
          configuration, and workflow automation.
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
            <span>PROJECT PERIOD</span>
            <p>October 2026</p>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <Reveal>
        <section className="case-study-section">
          <span className="eyebrow">01 — PROJECT OVERVIEW</span>

          <h2>
            Connecting a website to a
            <span> smoother signup experience.</span>
          </h2>

          <p>
            This internship project involved website improvements
            and CRM setup for a business seeking a more organized
            online experience for visitors and prospective customers.
          </p>

          <p>
            My contributions included website updates, bilingual
            signup journeys, contact tagging, confirmation pages,
            and automated email delivery for visitors requesting
            digital resources.
          </p>

          <div className="case-study-highlight">
            <div className="case-study-highlight-icon">
              <Workflow size={22} />
            </div>

            <div>
              <h3>The project focus</h3>
              <p>
                Connecting website forms, contact tagging,
                confirmation pages, and automated email delivery
                into a more connected signup journey.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* CHALLENGE */}
      <section className="case-study-section">
        <span className="eyebrow">
          02 — THE IMPLEMENTATION CHALLENGE
        </span>

        <h2>
          Making different website elements
          <span> work as one experience.</span>
        </h2>

        <p>
          A website signup journey involves more than collecting
          a visitor's information. The form, language selection,
          confirmation page, email template, and downloadable
          resource all need to work together.
        </p>

        <p>
          One of the main implementation tasks was configuring
          separate language-specific journeys so visitors could
          receive the appropriate confirmation experience and
          digital resource after signup.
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
              <article
                className="case-study-contribution"
                key={item.number}
              >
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

      {/* SIGNUP AND AUTOMATION */}
      <section className="case-study-section">
        <span className="eyebrow">
          04 — SIGNUP & AUTOMATION
        </span>

        <h2>
          Connected signup journeys.
          <span> Consistent follow-up.</span>
        </h2>

        <p>
          Separate signup experiences were configured for English-
          and Polish-speaking visitors. Each journey connected
          the corresponding form, contact tag, confirmation page,
          and resource delivery email.
        </p>

        <div className="case-study-feature-list">
          <article>
            <div className="case-study-feature-icon">
              <Languages size={20} />
            </div>
            <div>
              <h3>Signup form configuration</h3>
              <p>
                Configured language-specific forms, contact tags,
                and confirmation page redirection.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <FileText size={20} />
            </div>
            <div>
              <h3>Digital resource delivery</h3>
              <p>
                Uploaded PDF resources to the platform's media
                storage and added the appropriate download links
                to the email templates.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <Workflow size={20} />
            </div>
            <div>
              <h3>Automation workflows</h3>
              <p>
                Configured separate workflows for the signup
                journeys and tested the configured steps after
                receiving approval to publish.
              </p>
            </div>
          </article>
        </div>

        {/* WORKFLOW VISUAL */}
        <div className="signup-process">
          <div className="signup-process-heading">
            <span className="eyebrow">THE USER JOURNEY</span>
            <h3>From signup to resource delivery.</h3>
            <p>
              A simplified view of the language-specific
              signup and email delivery process.
            </p>
          </div>

          <div className="signup-process-steps">
            <div className="signup-process-step">
              <div className="signup-process-icon">
                <Languages size={21} />
              </div>
              <div>
                <span>STEP 01</span>
                <h4>Language selection</h4>
                <p>English or Polish</p>
              </div>
            </div>

            <div className="signup-process-connector" />

            <div className="signup-process-step">
              <div className="signup-process-icon">
                <UserPlus size={21} />
              </div>
              <div>
                <span>STEP 02</span>
                <h4>Form submission</h4>
                <p>Visitor requests the guide</p>
              </div>
            </div>

            <div className="signup-process-connector" />

            <div className="signup-process-step">
              <div className="signup-process-icon">
                <Workflow size={21} />
              </div>
              <div>
                <span>STEP 03</span>
                <h4>CRM workflow</h4>
                <p>Contact tagging and automation</p>
              </div>
            </div>

            <div className="signup-process-connector" />

            <div className="signup-process-step">
              <div className="signup-process-icon">
                <Send size={21} />
              </div>
              <div>
                <span>STEP 04</span>
                <h4>Email delivery</h4>
                <p>Corresponding guide email</p>
              </div>
            </div>

            <div className="signup-process-connector" />

            <div className="signup-process-step">
              <div className="signup-process-icon">
                <Download size={21} />
              </div>
              <div>
                <span>STEP 05</span>
                <h4>Resource access</h4>
                <p>Visitor downloads the guide</p>
              </div>
            </div>
          </div>
        </div>

        {/* BILINGUAL SIGNUP SCREENSHOTS */}
        <div className="signup-gallery">
          <div className="signup-gallery-heading">
            <span className="eyebrow">BILINGUAL USER EXPERIENCE</span>
            <h3>One signup journey. Two languages.</h3>
            <p>
              Separate English and Polish guide-request forms
              were configured to provide visitors with a
              localized signup experience.
            </p>
          </div>

          <div className="signup-gallery-grid">
            <figure className="signup-gallery-item">
              <img
                src={guideRequestEnglish}
                alt="English version of the digital guide request form"
              />
              <figcaption>
                <span>01</span>
                <div>
                  <h4>English Version</h4>
                  <p>English-language signup form</p>
                </div>
              </figcaption>
            </figure>

            <figure className="signup-gallery-item">
              <img
                src={guideRequestPolish}
                alt="Polish version of the digital guide request form"
              />
              <figcaption>
                <span>02</span>
                <div>
                  <h4>Wersja polska</h4>
                  <p>Polish-language signup form</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* EMAIL SCREENSHOTS */}
        <div className="signup-gallery email-gallery">
          <div className="signup-gallery-heading">
            <span className="eyebrow">AUTOMATED EMAIL DELIVERY</span>
            <h3>The right resource in the right language.</h3>
            <p>
              The delivery emails were configured with the
              corresponding guide download links, continuing
              the visitor experience after form submission.
            </p>
          </div>

          <div className="signup-gallery-grid">
            <figure className="signup-gallery-item">
              <img
                src={guideEmailEnglish}
                alt="English automated guide delivery email"
              />
              <figcaption>
                <span>03</span>
                <div>
                  <h4>English Delivery Email</h4>
                  <p>English guide download message</p>
                </div>
              </figcaption>
            </figure>

            <figure className="signup-gallery-item">
              <img
                src={guideEmailPolish}
                alt="Polish automated guide delivery email"
              />
              <figcaption>
                <span>04</span>
                <div>
                  <h4>Polish Delivery Email</h4>
                  <p>Polish guide download message</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* WEBSITE PAGES */}
      <section className="case-study-section">
        <span className="eyebrow">
          05 — WEBSITE PAGES & UPDATES
        </span>

        <h2>
          Improving the
          <span> website experience.</span>
        </h2>

        <p>
          Reviewed and updated relevant website pages,
          navigation, footer links, and visitor pathways
          to help direct people to the appropriate information
          and enquiry pages.
        </p>

        <div className="case-study-feature-list">
          {websitePages.map((page) => (
            <article key={page.name}>
              <div className="case-study-feature-icon">
                <Globe size={20} />
              </div>

              <div>
                <h3>{page.name}</h3>
                <p>{page.description}</p>
                <span className="eyebrow">{page.status}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TESTING */}
      <section className="case-study-section">
        <span className="eyebrow">
          06 — TESTING & VERIFICATION
        </span>

        <h2>
          Testing the experience
          <span> from signup to delivery.</span>
        </h2>

        <p>
          After receiving approval to publish the automation
          workflows, I tested the signup journeys to verify that
          the forms, contact tags, confirmation pages, emails,
          and resource download links worked as expected.
        </p>

        <div className="case-study-highlight">
          <div className="case-study-highlight-icon">
            <CheckCircle2 size={22} />
          </div>

          <div>
            <h3>Signup journey testing</h3>
            <p>
              The configured signup journeys were tested from
              form submission through email delivery and
              resource downloads.
            </p>
          </div>
        </div>

        <div className="case-study-feature-list">
          {completedChecks.map((item) => (
            <article key={item}>
              <div className="case-study-feature-icon">
                <CheckCircle2 size={19} />
              </div>

              <div>
                <h3>{item}</h3>
                <p>Completed or verified during the project.</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROJECT STATUS */}
      <section className="case-study-section">
        <div className="case-study-highlight">
          <div className="case-study-highlight-icon">
            <ClipboardCheck size={22} />
          </div>

          <div>
            <h3>Project status</h3>
            <p>
              The main website updates and signup automation
              workflows were completed and tested. Some final
              checks on related enquiry pathways remained
              pending at the time of the project report.
            </p>
          </div>
        </div>
      </section>

      {/* TOOLKIT */}
      <section className="case-study-section">
        <span className="eyebrow">07 — TOOLS & TECHNOLOGIES</span>

        <h2>My implementation toolkit.</h2>

        <p>
          Platforms and tools used for website updates,
          form configuration, email setup, and automation.
        </p>

        <h3 className="technology-group-title">
          Platforms & Technologies
        </h3>

        <div className="technology-grid">
          {technologies.map((technology) => (
            <div className="technology-item" key={technology}>
              <Globe />
              <span>{technology}</span>
            </div>
          ))}
        </div>

        <h3 className="technology-group-title">
          Project Activities
        </h3>

        <div className="technology-grid">
          {projectTools.map((tool) => (
            <div className="technology-item" key={tool}>
              <ClipboardCheck />
              <span>{tool}</span>
            </div>
          ))}
        </div>
      </section>

      {/* REFLECTION */}
      <section className="case-study-section case-study-reflection">
        <span className="eyebrow">08 — REFLECTION</span>

        <h2>
          Learning how websites and automation
          <span> work together.</span>
        </h2>

        <p>
          This project helped me understand how website
          management and marketing automation can support
          a more organized visitor and lead capture experience.
        </p>

        <p>
          Working on separate language-specific signup
          journeys challenged me to pay attention to details
          across forms, tags, confirmation pages, email
          templates, and downloadable resources.
        </p>

        <p>
          I also gained practical experience reviewing website
          navigation, updating contact pathways, configuring
          email settings, and checking responsive layouts.
        </p>

        <p>
          Most importantly, this experience showed me how
          small improvements across different tools can
          contribute to a more connected and useful
          digital experience.
        </p>
      </section>

      {/* NEXT STEP */}
      <section className="case-study-next">
        <div>
          <p>Have a project in mind?</p>
          <h2>Let's create something meaningful.</h2>
        </div>

        <Link to="/#contact">
          Let's connect <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  )
}

export default InterimStaysWebsite
