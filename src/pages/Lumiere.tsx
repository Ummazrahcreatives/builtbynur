

import websiteImage from '../assets/lumiere/lumiere-preview.webp'
import pipelineImage from '../assets/lumiere/lumiere-crm-pipeline.webp'
import leadWorkflowImage from '../assets/lumiere/lumiere-lead-capture.webp'
import appointmentWorkflowImage from '../assets/lumiere/lumiere-appointment-workflow.webp'
import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  ClipboardList,
  Users,
  Workflow,
  CalendarCheck,
  Mail,
  Bell,
  CheckCircle2,
  GitBranch,
  Database,
} from 'lucide-react'

function Lumiere() {
  return (
    <main className="case-study">
      <section className="case-study-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <span className="eyebrow">
          WEBSITE & CRM AUTOMATION · DEMO PROJECT
        </span>

        <h1>
          Lumière — <span>Website & Client Journey Automation</span>
        </h1>

        <p className="case-study-intro">
          A conceptual skincare consultation business project
          demonstrating how a website, lead capture forms, CRM
          pipeline, and appointment workflows can work together
          to create a more organized customer journey.
        </p>

        <div className="case-study-meta">
          <div>
            <span>PROJECT TYPE</span>
            <p>Self-Initiated Concept Project</p>
          </div>

          <div>
            <span>MY ROLE</span>
            <p>Website & Automation Builder</p>
          </div>

          <div>
            <span>TOOLS</span>
            <p>GoHighLevel · Website Builder · CRM</p>
          </div>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">
          01 — PROJECT OVERVIEW
        </span>

        <h2>
          Connecting a business website with its customer journey.
        </h2>

        <p>
          Lumière is a conceptual skincare consultation business
          designed to demonstrate how a digital presence and
          business automation can work together.
        </p>

        <p>
          The project brings together a service website,
          consultation request form, CRM pipeline, and
          appointment-related workflows. The goal is to
          organize incoming enquiries and support consistent
          communication throughout the customer journey.
        </p>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">
          02 — WEBSITE EXPERIENCE
        </span>

        <h2>
          A welcoming digital experience for potential clients.
        </h2>

        <p>
          The website introduces the fictional skincare
          consultation service and guides visitors toward
          requesting a consultation.
        </p>

        <div className="case-study-feature-list">
          <article>
            <div className="case-study-feature-icon">
              <Globe size={20} />
            </div>
            <div>
              <h3>Service-focused landing page</h3>
              <p>
                Presents the brand, skincare concerns,
                available treatments, and consultation
                approach.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <ClipboardList size={20} />
            </div>
            <div>
              <h3>Consultation request form</h3>
              <p>
                Provides visitors with a form to submit
                their contact details and skincare concerns.
              </p>
            </div>
          </article>

          <article>
            <div className="case-study-feature-icon">
              <Users size={20} />
            </div>
            <div>
              <h3>Supporting website sections</h3>
              <p>
                Includes treatment information, testimonials,
                frequently asked questions, and consultation
                calls to action.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">
          03 — LEAD CAPTURE AUTOMATION
        </span>

        <h2>
          From consultation request to organized lead.
        </h2>

        <p>
          The lead capture workflow connects the consultation
          form with GoHighLevel CRM actions to organize new
          enquiries and notify the business.
        </p>

        <div className="contribution-list">
          <article>
            <h3>01. Form submission</h3>
            <p>
              A submitted consultation form triggers the
              lead capture workflow.
            </p>
          </article>

          <article>
            <h3>02. Contact management</h3>
            <p>
              The workflow creates or updates the contact
              record and assigns a lead owner.
            </p>
          </article>

          <article>
            <h3>03. CRM pipeline organization</h3>
            <p>
              An opportunity is created and the contact
              is tagged as a new Lumière lead.
            </p>
          </article>

          <article>
            <h3>04. Communication and task creation</h3>
            <p>
              The workflow sends a consultation request
              notification and creates a task for follow-up.
            </p>
          </article>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">
          04 — CRM PIPELINE
        </span>

        <h2>
          Giving every enquiry a clear next step.
        </h2>

        <p>
          A dedicated opportunity pipeline organizes
          consultation enquiries according to their progress,
          making it easier to track the customer journey.
        </p>

        <div className="case-study-contributions">
          <article className="case-study-contribution">
            <div className="case-study-contribution-top">
              <span>01</span>
              <Users size={21} />
            </div>
            <h3>New Consultation Request</h3>
            <p>
              A new enquiry has been received and is ready
              for follow-up.
            </p>
          </article>

          <article className="case-study-contribution">
            <div className="case-study-contribution-top">
              <span>02</span>
              <Mail size={21} />
            </div>
            <h3>Contact Attempted</h3>
            <p>
              The business has moved the enquiry into
              its contact and follow-up stage.
            </p>
          </article>

          <article className="case-study-contribution">
            <div className="case-study-contribution-top">
              <span>03</span>
              <CalendarCheck size={21} />
            </div>
            <h3>Consultation Booked</h3>
            <p>
              The prospect has progressed to a scheduled
              consultation.
            </p>
          </article>

          <article className="case-study-contribution">
            <div className="case-study-contribution-top">
              <span>04</span>
              <CheckCircle2 size={21} />
            </div>
            <h3>Consultation Completed</h3>
            <p>
              The consultation has reached its completed
              stage in the pipeline.
            </p>
          </article>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">
          05 — APPOINTMENT AUTOMATION
        </span>

        <h2>
          Supporting a smoother booking experience.
        </h2>

        <p>
          A separate appointment management workflow
          responds to bookings made through the Lumière
          calendar.
        </p>

        <div className="contribution-list">
          <article>
            <h3>01. Appointment booking trigger</h3>
            <p>
              The workflow starts when a customer books
              an appointment through the designated calendar.
            </p>
          </article>

          <article>
            <h3>02. Opportunity management</h3>
            <p>
              The workflow creates a Lumière opportunity
              if one does not already exist.
            </p>
          </article>

          <article>
            <h3>03. Appointment confirmation</h3>
            <p>
              An appointment confirmation email is sent
              following the booking.
            </p>
          </article>

          <article>
            <h3>04. Scheduled reminder step</h3>
            <p>
              The workflow includes a waiting step scheduled
              for one day before the appointment.
            </p>
          </article>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">
          06 — TECHNOLOGIES & TOOLS
        </span>

        <h2>Tools behind the experience.</h2>

        <div className="technology-grid">
          <div className="technology-item">
            <Database />
            <span>GoHighLevel CRM</span>
          </div>

          <div className="technology-item">
            <Globe />
            <span>Website Builder</span>
          </div>

          <div className="technology-item">
            <ClipboardList />
            <span>Forms</span>
          </div>

          <div className="technology-item">
            <GitBranch />
            <span>CRM Pipeline</span>
          </div>

          <div className="technology-item">
            <Workflow />
            <span>Workflow Automation</span>
          </div>

          <div className="technology-item">
            <CalendarCheck />
            <span>Calendar Automation</span>
          </div>

          <div className="technology-item">
            <Mail />
            <span>Email Automation</span>
          </div>

          <div className="technology-item">
            <Bell />
            <span>Notifications & Tasks</span>
          </div>
        </div>
      </section>

      <section className="case-study-section case-study-reflection">
        <span className="eyebrow">
          07 — REFLECTION
        </span>

        <h2>
          Bringing website design and automation together.
        </h2>

        <p>
          This project helped me explore how a business website
          can become part of a wider customer management system.
          Beyond presenting services online, the website can
          guide visitors toward an enquiry journey supported
          by CRM organization and automated communication.
        </p>

        <p>
          It also strengthened my understanding of contact
          management, opportunity pipelines, workflow triggers,
          appointment automation, and the importance of
          creating consistent customer experiences.
        </p>
      </section>

      <section className="case-study-next">
        <div>
          <p>Interested in a more organized customer journey?</p>
          <h2>Let's build smarter business systems.</h2>
        </div>

        <Link to="/#contact">
          Let's connect <ArrowUpRight size={17} />
        </Link>
      </section>

<section className="case-study-section lumiere-visual-section">
  <span className="eyebrow">PROJECT PREVIEW</span>
  <h2>A look inside Lumière.</h2>
  <p>
    A closer look at the website experience and the
    systems supporting the customer journey.
  </p>

  <figure className="lumiere-image lumiere-website-image">
    <img src={websiteImage} alt="Lumière skincare consultation website preview" />
    <figcaption>
      The Lumière website — a welcoming experience designed
      to guide visitors toward a consultation.
    </figcaption>
  </figure>
</section>

<section className="case-study-section lumiere-visual-section">
  <span className="eyebrow">CRM EXPERIENCE</span>
  <h2>Every enquiry has a place.</h2>
  <p>
    The CRM pipeline organizes consultation requests
    and makes each stage of the customer journey visible.
  </p>

  <figure className="lumiere-image">
    <img src={pipelineImage} alt="Lumière CRM consultation opportunity pipeline" />
    <figcaption>
      Lumière consultation pipeline — from new enquiry
      to completed consultation.
    </figcaption>
  </figure>
</section>

<section className="case-study-section lumiere-visual-section">
  <span className="eyebrow">WORKFLOW AUTOMATION</span>
  <h2>Behind the scenes of lead management.</h2>
  <p>
    The lead capture workflow connects form submissions
    with contact management, opportunity creation,
    notifications, and follow-up tasks.
  </p>

  <figure className="lumiere-image">
    <img src={leadWorkflowImage} alt="Lumière lead capture automation workflow" />
    <figcaption>
      Lead capture automation — connecting incoming
      consultation requests with CRM actions.
    </figcaption>
  </figure>
</section>

<section className="case-study-section lumiere-visual-section">
  <span className="eyebrow">APPOINTMENT MANAGEMENT</span>
  <h2>Keeping the booking journey connected.</h2>
  <p>
    A separate workflow handles calendar bookings,
    opportunity management, and appointment confirmation.
  </p>

  <figure className="lumiere-image lumiere-workflow-image">
    <img src={appointmentWorkflowImage} alt="Lumière consultation appointment automation workflow" />
    <figcaption>
      Appointment management — booking trigger,
      opportunity check, confirmation, and scheduled wait.
    </figcaption>
  </figure>
</section>

    </main>
  )
}

export default Lumiere
