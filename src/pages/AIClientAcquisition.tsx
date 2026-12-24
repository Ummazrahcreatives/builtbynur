
import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Webhook,
  BrainCircuit,
  Database,
  Mail,
  CalendarCheck,
  Workflow,
} from 'lucide-react'

import {
  SiMake,
  SiGooglegemini,
} from 'react-icons/si'

import leadCaptureImage from '../assets/ai-client-acquisition/lead-capture-form.webp'
import makeAutomationImage from '../assets/ai-client-acquisition/make-automation.webp'
import crmAnalysisImage from '../assets/ai-client-acquisition/crm-contact-analysis.webp'
import crmPipelineImage from '../assets/ai-client-acquisition/crm-pipeline.webp'
import discoveryPrepImage from '../assets/ai-client-acquisition/discovery-call-prep.webp'

const workflowSteps = [
  {
    number: '01',
    title: 'Lead capture',
    description:
      'A prospect submits a website inquiry form with their contact details, business type, and biggest business challenge.',
    icon: Globe,
  },
  {
    number: '02',
    title: 'Webhook trigger',
    description:
      'The form submission triggers a Make.com webhook, passing the lead information into the automation scenario.',
    icon: Webhook,
  },
  {
    number: '03',
    title: 'AI-powered analysis',
    description:
      'Google Gemini analyzes the prospect’s challenge, evaluates urgency, and generates personalized follow-up content and discovery-call preparation notes.',
    icon: BrainCircuit,
  },
  {
    number: '04',
    title: 'CRM synchronization',
    description:
      'The AI-generated results are parsed and used to update the prospect’s contact record and relevant custom fields in GoHighLevel.',
    icon: Database,
  },
  {
    number: '05',
    title: 'Follow-up and call preparation',
    description:
      'Personalized email content and discovery-call notes help organize the next steps in the prospect journey.',
    icon: CalendarCheck,
  },
]

const gallery = [
  {
    number: '01',
    title: 'Lead capture experience',
    description:
      'The website inquiry form collects the information needed to understand and qualify incoming prospects.',
    image: leadCaptureImage,
    alt: 'Website discovery call and lead qualification form',
  },
  {
    number: '02',
    title: 'Automation scenario',
    description:
      'Make.com connects the incoming webhook, Gemini AI request, JSON parsing, and GoHighLevel contact update.',
    image: makeAutomationImage,
    alt: 'Make.com automation scenario showing connected workflow modules',
  },
  {
    number: '03',
    title: 'AI analysis inside the CRM',
    description:
      'AI-generated urgency scores, personalized email content, and lead information are stored in the contact record.',
    image: crmAnalysisImage,
    alt: 'GoHighLevel contact record displaying AI-generated lead information',
  },
  {
    number: '04',
    title: 'Lead pipeline management',
    description:
      'The CRM pipeline provides a visual way to organize and monitor prospects as they move through the sales process.',
    image: crmPipelineImage,
    alt: 'GoHighLevel opportunities pipeline',
  },
  {
    number: '05',
    title: 'Discovery-call preparation',
    description:
      'AI-generated summaries, meeting objectives, recommended services, and discovery questions help prepare for conversations.',
    image: discoveryPrepImage,
    alt: 'GoHighLevel contact record with discovery call preparation notes and appointment details',
  },
]

function AIClientAcquisition() {
  return (
    <main className="case-study ai-acquisition">

      {/* HERO */}
      <section className="case-study-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <span className="eyebrow">
          AI & CRM AUTOMATION · DEMO PROJECT
        </span>

        <h1>
          AI Lead Qualification &amp;{' '}
          <span>Discovery Call Prep System</span>
        </h1>

        <p className="case-study-intro">
          An AI-assisted lead qualification system that transforms
          website inquiries into organized CRM records, personalized
          follow-ups, and actionable discovery-call preparation notes.
        </p>

        <div className="case-study-meta">
          <div>
            <span>PROJECT TYPE</span>
            <p>Self-Initiated Demo Project</p>
          </div>

          <div>
            <span>MY ROLE</span>
            <p>Automation Builder</p>
          </div>

          <div>
            <span>PROJECT FOCUS</span>
            <p>AI Lead Scoring &amp; CRM Automation</p>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="case-study-section">
        <span className="eyebrow">01 — PROJECT OVERVIEW</span>

        <h2>
          From website inquiry to a better-prepared sales conversation.
        </h2>

        <p>
          This self-initiated demo explores how AI and workflow
          automation can reduce the manual work involved in reviewing
          leads and preparing for discovery calls.
        </p>

        <p>
          When a prospect submits an inquiry, Make.com sends their
          information to Google Gemini AI for analysis. The generated
          urgency score, personalized follow-up content, and call
          preparation notes are then synchronized with GoHighLevel.
        </p>

        <div className="case-study-highlight">
          <span>THE GOAL</span>
          <p>
            Create a more organized lead qualification process while
            helping businesses respond to prospects with more relevant
            communication.
          </p>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="case-study-section">
        <span className="eyebrow">02 — AUTOMATION WORKFLOW</span>

        <h2>How the system works.</h2>

        <p>
          The workflow connects website lead capture, AI analysis,
          data processing, and CRM automation into one connected journey.
        </p>

        <div className="acquisition-workflow">
          {workflowSteps.map((step) => {
            const StepIcon = step.icon

            return (
              <article className="acquisition-workflow-step" key={step.number}>
                <div className="acquisition-step-icon">
                  <StepIcon size={21} strokeWidth={1.6} />
                </div>

                <div className="acquisition-step-content">
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* SCREENSHOT GALLERY */}
      <section className="case-study-section acquisition-gallery-section">
        <span className="eyebrow">03 — PROJECT WALKTHROUGH</span>

        <h2>A closer look at the implementation.</h2>

        <p>
          Selected screenshots showing the website entry point,
          automation scenario, CRM integration, and AI-generated outputs.
        </p>

        <div className="acquisition-gallery">
          {gallery.map((item) => (
            <article className="acquisition-gallery-item" key={item.number}>
              <div className="acquisition-gallery-image">
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>

              <div className="acquisition-gallery-caption">
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTRIBUTION */}
      <section className="case-study-section">
        <span className="eyebrow">04 — MY CONTRIBUTION</span>

        <h2>Designing the automation logic.</h2>

        <div className="contribution-list">
          <article>
            <h3>Workflow design and integration</h3>
            <p>
              Designed the Make.com scenario to connect website
              submissions, webhook triggers, AI processing, and
              GoHighLevel CRM updates.
            </p>
          </article>

          <article>
            <h3>AI lead qualification</h3>
            <p>
              Developed the Gemini prompt logic to analyze prospect
              challenges and assign an AI Urgency Score.
            </p>
          </article>

          <article>
            <h3>Personalized follow-up generation</h3>
            <p>
              Configured AI-generated email content that acknowledges
              each prospect’s stated challenge and supports more
              relevant follow-up communication.
            </p>
          </article>

          <article>
            <h3>Discovery-call preparation</h3>
            <p>
              Incorporated AI-generated summaries, meeting objectives,
              recommended services, and discovery questions into
              the CRM record.
            </p>
          </article>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="case-study-section">
        <span className="eyebrow">05 — TECHNOLOGIES</span>

        <h2>Tools and technologies.</h2>

        <div className="technology-grid">
          <div className="technology-item">
            <Workflow />
            <span>GoHighLevel</span>
          </div>

          <div className="technology-item">
            <SiMake />
            <span>Make.com</span>
          </div>

          <div className="technology-item">
            <SiGooglegemini />
            <span>Google Gemini AI</span>
          </div>

          <div className="technology-item">
            <Webhook />
            <span>Webhooks</span>
          </div>

          <div className="technology-item">
            <Database />
            <span>CRM Integration</span>
          </div>

          <div className="technology-item">
            <Mail />
            <span>Email Automation</span>
          </div>

          <div className="technology-item">
            <Workflow />
            <span>Workflow Automation</span>
          </div>

          <div className="technology-item">
            <BrainCircuit />
            <span>AI Prompt Design</span>
          </div>
        </div>
      </section>

      {/* LEARNINGS */}
      <section className="case-study-section case-study-reflection">
        <span className="eyebrow">06 — KEY TAKEAWAYS</span>

        <h2>
          Making every lead easier to understand and act on.
        </h2>

        <p>
          Building this system strengthened my practical understanding
          of webhook integrations, AI prompt design, structured data
          processing, CRM synchronization, and automated customer
          communication.
        </p>

        <p>
          It also demonstrated how different tools can work together
          to support a more consistent and organized sales process.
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

export default AIClientAcquisition
