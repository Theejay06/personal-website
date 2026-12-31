import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { SocialLinks } from './Shared'

export default function Contact() {
  return <section id="contact" className="section" aria-labelledby="contact-title"><div className="container"><div className="contact-node"><div><h2 id="contact-title">Let's build<br />something.</h2><p className="contact-description">Have an internship opportunity, project, or just want to talk tech? I'd love to hear from you.</p></div><div className="contact-actions">{profile.email ? <a className="button" href={`mailto:${profile.email}`}>Send a message <ArrowUpRight size={18} /></a> : <><button className="button" disabled>Send a message <ArrowUpRight size={18} /></button><p className="contact-pending">Email address to be added.</p></>}<SocialLinks /></div></div></div></section>
}
