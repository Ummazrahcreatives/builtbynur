
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Bot,
  Code2,
  Workflow,
  Globe,
} from 'lucide-react'

type ProjectCardProps = {
  number: string
  category: string
  title: string
  description: string
  technologies: string[]
  link: string
  image?: string
}

function ProjectCard({
  number,
  category,
  title,
  description,
  technologies,
  link,
  image,
}: ProjectCardProps) {
 const previewIcon =
  category.includes('WEB APPLICATION')
    ? Code2
    : category.includes('WEBSITE')
      ? Globe
      : category.includes('AI')
        ? Bot
        : Workflow

  const PreviewIcon = previewIcon

  return (
    <article className="project-card">
      <Link to={link} className="project-card-preview" aria-label={`View ${title}`}>
        {image ? (
          <img
            src={image}
            alt={`${title} project preview`}
            className={`project-preview-image project-preview-image-${number}`}
          />
        ) : (
          <div className={`project-preview-art project-preview-${number}`}>
            <div className="preview-window">
              <div className="preview-window-top">
                <span />
                <span />
                <span />
                <small>BUILTBYNUR / {number}</small>
              </div>

              <div className="preview-window-content">
                <div className="preview-icon">
                  <PreviewIcon size={27} strokeWidth={1.4} />
                </div>

                <span className="preview-label">{category}</span>
                <h4>{title}</h4>

                <div className="preview-lines">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="preview-bottom">
                  <span>Thoughtful solutions</span>
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </div>
        )}

        <span className="project-preview-action">
          <ArrowUpRight size={19} />
        </span>
      </Link>

      <div className="project-card-top">
        <span className="project-number">{number}</span>
        <span className="project-category">{category}</span>
      </div>

      <div className="project-card-content">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="project-technologies">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <Link to={link} className="project-card-link">
        Explore project <ArrowUpRight size={17} />
      </Link>
    </article>
  )
}

export default ProjectCard
