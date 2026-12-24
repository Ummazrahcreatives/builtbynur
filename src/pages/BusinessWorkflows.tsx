
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

function BusinessWorkflows() {
  return (
    <main className="case-study">
      <section className="case-study-hero">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <span className="eyebrow">BUSINESS PROCESS WORKFLOWS</span>

        <h1>
          Business Expense <span>Workflows</span>
        </h1>

        <p className="case-study-intro">
          Supporting structured expense-processing workflows
          through organized receipt handling and documentation.
        </p>

        <div className="case-study-meta">
          <div>
            <span>PROJECT FOCUS</span>
            <p>Expense Processing</p>
          </div>
          <div>
            <span>WORK AREAS</span>
            <p>Purchase Orders · Credit Card Expenses</p>
          </div>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">01 — PROJECT OVERVIEW</span>
        <h2>Bringing structure to everyday business processes.</h2>

        <p>
          This experience involved supporting expense-processing
          activities, including purchase order and credit card
          expenses, with receipts submitted through a shared
          communication channel.
        </p>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">02 — WORK AREAS</span>
        <h2>What the workflow involved.</h2>

        <div className="contribution-list">
          <article>
            <h3>Expense documentation</h3>
            <p>
              Working with expense records and supporting
              documentation for purchase order and credit
              card transactions.
            </p>
          </article>

          <article>
            <h3>Receipt handling</h3>
            <p>
              Handling receipts submitted through a shared
              communication channel for expense-processing
              activities.
            </p>
          </article>

          <article>
            <h3>Process organization</h3>
            <p>
              Following the provided expense-processing
              template and workflow requirements to keep
              information structured.
            </p>
          </article>
        </div>
      </section>

      <section className="case-study-section">
        <span className="eyebrow">03 — SKILLS DEVELOPED</span>
        <h2>Practical skills and experience.</h2>

        <div className="case-study-tags">
          {[
            'Expense Processing',
            'Documentation',
            'Receipt Handling',
            'Process Coordination',
            'Attention to Detail',
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="case-study-section case-study-reflection">
        <span className="eyebrow">04 — REFLECTION</span>
        <h2>Understanding the value of organized processes.</h2>

        <p>
          This experience reinforced the importance of accurate
          documentation, consistency, and following established
          workflows when supporting day-to-day business operations.
        </p>
      </section>

      <section className="case-study-next">
        <p>Interested in working together?</p>
        <Link to="/#contact">
          Let's connect <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  )
}

export default BusinessWorkflows
