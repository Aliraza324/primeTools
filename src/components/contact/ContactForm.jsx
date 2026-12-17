import { useState } from 'react'
import { SUPPORT_EMAIL } from '../../data/nav'
import { AnimatedIcon, SendIcon } from '../../icons/icons'
import Button from '../common/Button'

const FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', wide: true },
  { name: 'message', label: 'Message', as: 'textarea', rows: 5, wide: true },
]

const inputStyle =
  'mt-1.5 block w-full rounded-lg border-2 border-line bg-white px-3.5 py-3 text-base outline-none focus:border-brand'

const buildMailto = (form) => {
  const { name, email, subject, message } = Object.fromEntries(new FormData(form))
  const body = `${message}\n\n${name}\n${email}`
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// There is no backend yet, so the form opens the visitor's own email app.
const ContactForm = () => {
  const [isOpened, setIsOpened] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    window.location.href = buildMailto(event.currentTarget)
    setIsOpened(true)
  }

  return (
    <form onSubmit={handleSubmit} data-icon-parent className="grid gap-4 sm:gap-5 sm:grid-cols-2">
      {FIELDS.map(({ name, label, as: Tag = 'input', wide, ...props }) => (
        <div key={name} className={wide ? 'sm:col-span-2' : ''}>
          <label htmlFor={`contact-${name}`} className="text-[15px] font-medium">{label}</label>
          <Tag id={`contact-${name}`} name={name} required className={inputStyle} {...props} />
        </div>
      ))}
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full sm:w-auto">
          <AnimatedIcon icon={SendIcon} size={20} />
          Open in my email app
        </Button>
        <p role="status" className="mt-4 text-muted">
          {isOpened
            ? `Your email app should now show the message. If it didn’t open, write to ${SUPPORT_EMAIL}.`
            : 'This fills in an email for you. Press send there and we’ll reply within 24–48 hours.'}
        </p>
      </div>
    </form>
  )
}

export default ContactForm
