import { useEffect, useRef, useState } from 'react'
import { Check, Star, X } from 'lucide-react'
import { submitFeedback } from './api'
import './FeedbackDialog.css'

const promptSeenKey = 'easy-hire-feedback-prompt-seen-v1'

function markPromptSeen() {
  try {
    window.localStorage.setItem(promptSeenKey, 'true')
  } catch {
    // Keep the feedback flow available when browser storage is disabled.
  }
}

export function FeedbackDialog({ mode, onClose, onOpenForm, onSubmitted }) {
  const dialogRef = useRef(null)
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [rating, setRating] = useState(0)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [publicConsent, setPublicConsent] = useState(false)

  useEffect(() => {
    if (!mode) return undefined
    const previousFocus = document.activeElement
    const dialog = dialogRef.current
    const focusable = () => Array.from(dialog?.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled])') || [])
    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusable()
      if (!items.length) return
      if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault()
        items.at(-1).focus()
      } else if (!event.shiftKey && document.activeElement === items.at(-1)) {
        event.preventDefault()
        items[0].focus()
      }
    }

    document.body.style.overflow = 'hidden'
    dialog?.querySelector('button, input, textarea')?.focus()
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      previousFocus?.focus?.()
    }
  }, [mode, onClose])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!rating) {
      setError('Choose a star rating to continue.')
      return
    }

    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const message = String(form.get('message') || '').trim()
    if (!isAnonymous && !name) {
      setError('Enter your name or choose anonymous.')
      return
    }
    if (message.length < 5) {
      setError('Please write at least a few words about your trip.')
      return
    }

    setStatus('submitting')
    try {
      const result = await submitFeedback({
        name,
        isAnonymous,
        rating,
        message,
        isPublic: publicConsent,
      })
      markPromptSeen()
      setStatus('success')
      if (result.feedback) onSubmitted(result.feedback)
    } catch (submitError) {
      setStatus('idle')
      setError(submitError.message)
    }
  }

  if (!mode) return null

  const isWelcome = mode === 'welcome'
  const isSuccess = mode === 'success' || status === 'success'
  return <div className="feedback-overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <section ref={dialogRef} className="feedback-dialog" role="dialog" aria-modal="true" aria-labelledby="feedback-dialog-title">
      <header className="feedback-dialog-header">
        <div><span className="eyebrow">EASY HIRE · MYSORE</span><h2 id="feedback-dialog-title">{isWelcome ? 'Welcome to Easy Hire' : isSuccess ? 'Thank you for your feedback' : 'Share your feedback'}</h2></div>
        <button className="feedback-close" type="button" onClick={onClose} aria-label="Close feedback"><X size={20}/></button>
      </header>

      {isWelcome ? <div className="feedback-welcome">
        <p>Have you travelled with us before? Your feedback helps our team make every ride better.</p>
        <button className="button button-primary" type="button" onClick={() => { markPromptSeen(); onOpenForm() }}>Yes, I’d like to leave feedback</button>
        <button className="feedback-skip" type="button" onClick={onClose}>I’m new here — continue to the website</button>
      </div> : isSuccess ? <div className="feedback-success">
        <span className="success-mark"><Check size={25}/></span>
        <p>{publicConsent ? 'Your feedback was saved and will appear in the passenger feedback section.' : 'Your feedback was sent privately to the Easy Hire team.'}</p>
        <button className="button button-primary" type="button" onClick={onClose}>Continue to the website</button>
      </div> : <>
        <div className="feedback-dialog-scroll">
          <p className="feedback-intro">Tell us how your previous trip went. You can share your name or stay anonymous.</p>
          <form id="feedback-form" className="feedback-form" onSubmit={handleSubmit}>
            <fieldset className="feedback-identity">
              <legend>How should we show your name?</legend>
              <label><input type="radio" name="identity" checked={!isAnonymous} onChange={() => setIsAnonymous(false)}/> Use my name</label>
              <label><input type="radio" name="identity" checked={isAnonymous} onChange={() => setIsAnonymous(true)}/> Anonymous</label>
            </fieldset>
            {!isAnonymous && <label className="feedback-field">Your name<input name="name" autoComplete="name" maxLength="60" placeholder="Your name" required/></label>}
            <fieldset className="feedback-rating">
              <legend>Your rating</legend>
              <div role="radiogroup" aria-label="Star rating" className="feedback-stars">
                {Array.from({ length: 5 }, (_, index) => {
                  const value = index + 1
                  return <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`} onClick={() => setRating(value)} onKeyDown={event => {
                    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
                    event.preventDefault()
                    const nextRating = event.key === 'ArrowRight' ? Math.min(5, value + 1) : Math.max(1, value - 1)
                    setRating(nextRating)
                    event.currentTarget.parentElement.querySelectorAll('button')[nextRating - 1]?.focus()
                  }}><Star size={30} fill={value <= rating ? 'currentColor' : 'none'}/></button>
                })}
              </div>
              <span className="feedback-rating-hint">{rating ? `${rating} out of 5 stars` : 'Select a star rating'}</span>
            </fieldset>
            <label className="feedback-field">Your message<textarea name="message" rows="4" minLength="5" maxLength="800" required placeholder="Tell us about your experience"/></label>
            <label className="feedback-consent"><input type="checkbox" checked={publicConsent} onChange={event => setPublicConsent(event.target.checked)}/><span>I’m happy for Easy Hire to show this feedback publicly {isAnonymous ? 'as anonymous' : 'with my name'}.</span></label>
            {error && <p className="feedback-error" role="alert">{error}</p>}
          </form>
        </div>
        <footer className="feedback-dialog-footer"><p>Your feedback is sent to the Easy Hire team.</p><button className="button button-primary" type="submit" form="feedback-form" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending…' : 'Send feedback'}</button></footer>
      </>}
    </section>
  </div>
}
