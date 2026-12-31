import { useState } from 'react'
import { certificates } from '../data/certificates'
import type { Certificate } from '../data/certificates'
import CertificateCard from './CertificateCard'
import CertificateModal from './CertificateModal'

export default function Certifications() {
  const [selection, setSelection] = useState<{ certificate?: Certificate } | null>(null)
  return <section id="certifications" className="section" aria-labelledby="certifications-title"><div className="container"><div className="section-heading"><h2 id="certifications-title">Certificates and memberships</h2></div><div className="runs"><p className="runs-summary node-bar"><span>{certificates.length ? `${certificates.length} completed` : 'None yet'}</span><span className="runs-hint">Select a row to open the document</span></p><ul>{certificates.length ? certificates.map(certificate => <CertificateCard key={certificate.id} certificate={certificate} onOpen={() => setSelection({ certificate })} />) : <CertificateCard onOpen={() => setSelection({})} />}</ul></div></div>{selection && <CertificateModal certificate={selection.certificate} onClose={() => setSelection(null)} />}</section>
}
