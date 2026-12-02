import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const submit = event => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMessage('Please enter a valid email address.'); return }
    setMessage('You’re on the list — look out for a little inspiration.')
    setEmail('')
  }
  return <div className={compact ? 'newsletter-form compact-newsletter' : 'newsletter-form'}>
    <form onSubmit={submit} noValidate><input aria-label="Email address" type="email" placeholder="Your email address" value={email} onChange={event => setEmail(event.target.value)} /><button type="submit" aria-label="Subscribe"><span>{compact ? 'Join' : 'Subscribe'}</span>{compact ? <ArrowRight size={16} /> : <ArrowRight size={17} />}</button></form>
    {message && <p className={`newsletter-message ${message.startsWith('You') ? 'success' : ''}`}>{message.startsWith('You') && <Check size={14} />}{message}</p>}
  </div>
}
