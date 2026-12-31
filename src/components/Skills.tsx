import { skills, learningFocus } from '../data/skills'

export default function Skills() {
  return <section id="skills" className="section" aria-labelledby="skills-title"><div className="container"><div className="section-heading"><h2 id="skills-title">Technologies and tools</h2></div><div className="toolbox">{skills.map(group => <div key={group.category} className="skill-group"><h3>{group.category}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div><p className="learning-focus"><span>Learning next:</span> {learningFocus.join(' / ')}</p></div></section>
}
