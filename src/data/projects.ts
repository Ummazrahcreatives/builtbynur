
import dashboardImage from '../assets/workforce-platform/dashboard.png'
import aiCustomerJourneyImage from '../assets/ai-customer-journey/workflow-overview.webp'
import lumiereImage from '../assets/lumiere/lumiere-preview.webp'
import aiClientAcquisitionImage from '../assets/ai-client-acquisition/make-automation.webp'
import guideRequestEnglish from '../assets/workforce-website/guide-request-english.webp'

export const projects = [
  {
    number: '01',
    category: 'WEB APPLICATION DEVELOPMENT · INTERNSHIP',
    title: 'Workforce Accommodation Platform',
    description:
      'A workforce accommodation application developed from existing interface designs and project requirements, with contributions in frontend implementation, authentication, database integration, security, and testing.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Supabase',
      'PostgreSQL',
    ],
    image: dashboardImage,
    link: '/projects/workforce-platform',
  },
  {
    number: '02',
    category: 'WEBSITE & CRM AUTOMATION · INTERNSHIP',
    title: 'Workforce Accommodation Website & CRM Automation',
    description:
      'Contributed to website improvements and CRM setup, including bilingual signup journeys, email delivery workflows, form configuration, and website updates.',
    technologies: [
      'GoHighLevel',
      'Website Management',
      'Email Automation',
      'Forms & Workflows',
    ],
    image: guideRequestEnglish,
    link: '/projects/workforce-website',
  },
  {
    number: '03',
    category: 'AI & WORKFLOW AUTOMATION · DEMO',
    title: 'AI-Powered Customer Journey Automation',
    description:
      'An n8n-based automation demo using Gemini AI to classify incoming leads, evaluate their needs, and support automated lead routing and CRM follow-up.',
    technologies: [
      'n8n',
      'Google Gemini',
      'Webhooks',
      'API Integration',
      'CRM Automation',
    ],
    image: aiCustomerJourneyImage,
    link: '/projects/ai-customer-journey',
  },
  {
    number: '04',
    category: 'AI & CRM AUTOMATION · DEMO',
    title: 'AI Client Acquisition System',
    description:
      'An AI-assisted lead qualification demo connecting form submissions, Make.com workflows, Gemini analysis, and GoHighLevel CRM fields for more personalized lead follow-up.',
    technologies: [
      'GoHighLevel',
      'Make.com',
      'Google Gemini',
      'Webhooks',
      'CRM Automation',
    ],
    image: aiClientAcquisitionImage,
    link: '/projects/ai-client-acquisition',
  },
  {
    number: '05',
    category: 'WEBSITE & CRM AUTOMATION · DEMO',
    title: 'Lumière — Website & Client Journey Automation',
    description:
      'A conceptual skincare consultation business project demonstrating how a website, lead capture forms, CRM pipeline, and appointment workflows can work together.',
    technologies: [
      'GoHighLevel',
      'Website Builder',
      'CRM Pipelines',
      'Workflow Automation',
      'Email Automation',
    ],
    image: lumiereImage,
    link: '/projects/lumiere',
  },
]
