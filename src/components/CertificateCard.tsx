import { ArrowUpRight, Check } from 'lucide-react'
import type { Certificate } from '../data/certificates'

export default function CertificateCard({ certificate, onOpen }: { certificate?: Certificate; onOpen: () => void }) {
  return <li><button className="certificate-card" onClick={onOpen} aria-label={certificate ? `Preview ${certificate.title}` : 'Preview certificate placeholder'}>
    <span className={`run-status ${certificate ? '' : 'is-empty'}`} aria-hidden="true">{certificate && <Check size={14} strokeWidth={3} />}</span>
    <span className="run-thumb" aria-hidden="true">{certificate && <img src={certificate.image} alt="" loading="lazy" />}</span>
    <span className="run-main"><span className="run-title">{certificate?.title || 'Room for what comes next.'}</span><span className="run-org">{certificate?.organization || 'Certificates to be added'}</span></span>
    <span className="run-type">{certificate ? certificate.type || 'Recognition' : ''}</span>
    <span className="run-date">{certificate?.date || 'Coming soon'}</span>
    <ArrowUpRight className="run-open" size={18} aria-hidden="true" />
  </button></li>
}
