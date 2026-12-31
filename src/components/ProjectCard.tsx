import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import type { Project } from '../data/projects'
import { ExternalLink } from './Shared'

export default function ProjectCard({ project, wide = false, stub = false }: { project: Project; wide?: boolean; stub?: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const reduced = useReducedMotion()
  const image = project.image && <img src={project.image} alt={project.imageAlt || `${project.shortTitle} project screenshot`} loading="lazy" width={1440} height={960} />

  return <article className={`project-card ${wide ? 'is-wide' : ''} ${stub ? 'has-stub' : ''}`} aria-labelledby={`project-${project.id}`}>
    <div className="node-bar">
      <span className={`status ${project.url ? 'is-live' : ''}`}>{project.status}</span>
      {project.role && <span className="node-meta">{project.role}</span>}
    </div>
    <div className="project-body">
      <div className={`project-visual project-visual-${project.id}`}>
        {project.image
          ? project.url
            ? <a className="project-preview-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live website (new tab)`}>{image}</a>
            : image
          : project.overview
            ? <ol className="flow-chain" aria-label="Workflow steps">{project.overview.map(step => <li key={step}>{step}</li>)}</ol>
            : <div className="project-placeholder"><span className="project-placeholder-title">{project.shortTitle}</span><span className="visual-footer">Design phase · Preview to follow</span></div>}
      </div>
      <div className="project-content">
        <h3 id={`project-${project.id}`}>{project.title}</h3>
        {project.description && <p className="project-description">{project.description}</p>}
        {project.engineering && <div className="engineering-summary"><h4>Behind the code</h4><ul>{project.engineering.map(item => <li key={item}>{item}</li>)}</ul>{project.evidenceNote && <p className="evidence-note">{project.evidenceNote}</p>}</div>}
        <div className="tech-list">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="project-actions">
          {(project.url || project.github) && <div className="project-links">{project.url && <ExternalLink href={project.url}>Live site</ExternalLink>}{project.github && <ExternalLink href={project.github}>Source</ExternalLink>}</div>}
          {project.details && <button className="details-toggle" type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded(value => !value)}>Details <motion.span animate={{ rotate: expanded ? 180 : 0 }}><ChevronDown size={16} /></motion.span></button>}
        </div>
        <AnimatePresence initial={false}>{expanded && project.details && <motion.div id={detailsId} className="project-details" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2 } }}><div className="project-details-content">{project.details.map(detail => <section key={detail.heading}><h4>{detail.heading}</h4><p>{detail.text}</p></section>)}</div></motion.div>}</AnimatePresence>
      </div>
    </div>
  </article>
}
