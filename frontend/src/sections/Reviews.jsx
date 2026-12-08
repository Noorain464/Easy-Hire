import { Star } from 'lucide-react'
import { SectionTitle } from '../components/UI'

export function Reviews({ feedback = [] }) {
  if (!feedback.length) return null
  return <section className="section reviews-section is-visible" id="reviews"><div className="container"><SectionTitle eyebrow="PASSENGER FEEDBACK" title="Experiences shared by our passengers."/><div className="reviews-grid">{feedback.map(review => <article className="review-card" key={review.id}><div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill={index < review.rating ? 'currentColor' : 'none'}/>)}</div><p>“{review.message}”</p><strong>{review.name}</strong></article>)}</div></div></section>
}
