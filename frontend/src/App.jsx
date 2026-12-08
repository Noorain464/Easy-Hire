import { useCallback, useEffect, useState } from 'react'
import { destinations, siteConfig } from './data/siteConfig'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { MobileActionBar } from './components/MobileActionBar'
import { EnquiryModal } from './features/enquiry/EnquiryModal'
import { Hero } from './sections/Hero'
import { Fleet } from './sections/Fleet'
import { HowItWorks } from './sections/HowItWorks'
import { Reviews } from './sections/Reviews'
import { FeedbackDialog } from './features/feedback/FeedbackDialog'
import { getPublicFeedback } from './features/feedback/api'
import './App.css'

function App() {
  const [enquiryTrip, setEnquiryTrip] = useState(null)
  const [feedback, setFeedback] = useState([])
  const [feedbackMode, setFeedbackMode] = useState(null)
  const openEnquiry = useCallback((trip = {}) => setEnquiryTrip(trip), [])
  const closeEnquiry = useCallback(() => setEnquiryTrip(null), [])
  const closeFeedback = useCallback(() => {
    try { window.localStorage.setItem('easy-hire-feedback-prompt-seen-v1', 'true') } catch { /* Storage may be disabled. */ }
    setFeedbackMode(null)
  }, [])
  const openFeedbackForm = useCallback(() => {
    try { window.localStorage.setItem('easy-hire-feedback-prompt-seen-v1', 'true') } catch { /* Storage may be disabled. */ }
    setFeedbackMode('form')
  }, [])
  const addPublicFeedback = useCallback((review) => {
    setFeedback(current => [review, ...current.filter(item => item.id !== review.id)].slice(0, 12))
  }, [])

  useEffect(() => {
    document.title = siteConfig.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', siteConfig.description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', siteConfig.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', siteConfig.description)
  }, [])

  useEffect(() => {
    let cancelled = false
    getPublicFeedback()
      .then(items => { if (!cancelled) setFeedback(items) })
      .catch(() => { if (!cancelled) setFeedback([]) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    let hasSeenPrompt = false
    try { hasSeenPrompt = window.localStorage.getItem('easy-hire-feedback-prompt-seen-v1') === 'true' } catch { /* Show the prompt if storage is unavailable. */ }
    if (hasSeenPrompt) return undefined
    const timeout = window.setTimeout(() => setFeedbackMode('welcome'), 900)
    return () => window.clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.section')
    if (!('IntersectionObserver' in window)) {
      sections.forEach(section => section.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.06 })

    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const schema = {
    '@context': 'https://schema.org',
    '@type': ['TaxiService', 'LocalBusiness'],
    name: siteConfig.brand,
    description: siteConfig.description,
    telephone: siteConfig.phoneLink || siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: 'IN',
    },
    areaServed: [siteConfig.city, ...destinations.map(destination => destination.shortName)],
    serviceType: ['Airport taxi', 'Outstation cab', 'Driver-included taxi'],
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <Header onEnquire={openEnquiry} onFeedback={openFeedbackForm} />
    <main>
      <Hero onEnquire={openEnquiry} />
      <HowItWorks />
      <Fleet onEnquire={openEnquiry} />
      <Reviews feedback={feedback} />
    </main>
    <Footer onEnquire={openEnquiry} onFeedback={openFeedbackForm} />
    <MobileActionBar onEnquire={openEnquiry} />
    {enquiryTrip && <EnquiryModal key={`${enquiryTrip.type || 'other'}-${enquiryTrip.drop || ''}-${enquiryTrip.car || ''}`} initialTrip={enquiryTrip} onClose={closeEnquiry} />}
    <FeedbackDialog mode={feedbackMode} onClose={closeFeedback} onOpenForm={openFeedbackForm} onSubmitted={addPublicFeedback} />
  </>
}

export default App
