import { ArrowRight, MessageSquareText } from 'lucide-react'
import brandLogo from '../assets/easy-hire-logo-transparent.png'
import { TalkMenu } from './TalkMenu'

export function Header({ onEnquire, onFeedback }) {
  return <header className="site-header">
    <div className="container nav-wrap">
      <a href="#home" aria-label="Easy Hire home"><img className="brand-logo" src={brandLogo} alt="Easy Hire" /></a>
      <div className="nav-actions">
        <button className="button button-quiet nav-feedback" type="button" onClick={onFeedback}><MessageSquareText size={16}/> Feedback</button>
        <TalkMenu />
        <button className="button button-primary nav-enquire" onClick={onEnquire}>Enquire about the trip <ArrowRight size={16}/></button>
      </div>
    </div>
  </header>
}
