import { useEffect, useRef } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const flow = useRef<HTMLDivElement>(null)
  // The pulse on the wire plays once, the first time the sections come into view.
  useEffect(() => {
    const element = flow.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { element.classList.add('is-live'); observer.disconnect() }
    }, { threshold: 0.02 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <MotionConfig reducedMotion="user"><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main" tabIndex={-1}><Hero /><div ref={flow} className="flow"><Projects /><About /><Skills /><Certifications /><Education /><Contact /></div></main><Footer /></MotionConfig>
}
