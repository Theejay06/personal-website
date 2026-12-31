import type { ReactNode } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function ExternalLink({ href, children, className = 'text-link' }: { href?: string | null; children: ReactNode; className?: string }) {
  return href
    ? <a className={className} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">{children}<ArrowUpRight size={16} aria-hidden="true" /></a>
    : <span className={`${className} pending-link`} aria-disabled="true">{children}<span className="pending-label">Pending</span></span>
}

export function SocialLinks() {
  return <div className="social-links">
    <ExternalLink href={profile.github}><Github size={15} aria-hidden="true" />GitHub</ExternalLink>
    <ExternalLink href={profile.linkedin}><Linkedin size={15} aria-hidden="true" />LinkedIn</ExternalLink>
    <ExternalLink href={profile.email ? `mailto:${profile.email}` : null}><Mail size={15} aria-hidden="true" />Email</ExternalLink>
  </div>
}
