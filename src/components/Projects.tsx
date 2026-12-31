import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

// Full-width cards sit at the ends; the rest pair up. A card on the left edge (or full width) gets a stub joining it to the wire.
const placed = projects.map((project, index) => {
  const wide = index === 0 || index === projects.length - 1
  const middleIndex = index - 1
  return { project, wide, stub: wide || middleIndex % 2 === 0 }
})

export default function Projects() {
  return <section id="work" className="section" aria-labelledby="work-title"><div className="container"><div className="section-heading"><h2 id="work-title">Selected projects</h2></div><div className="project-grid">{placed.map(({ project, wide, stub }) => <ProjectCard key={project.id} project={project} wide={wide} stub={stub} />)}</div></div></section>
}
