import { Link } from 'react-router-dom'

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
const linkStyle = 'font-medium text-brand underline underline-offset-4 [overflow-wrap:anywhere]'

// Renders **bold** and [label](url) inside plain text.
const RichText = ({ text }) =>
  text.split(TOKEN).map((part, index) => {
    if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>

    const link = part.match(/^\[(.+)\]\((.+)\)$/)
    if (!link) return part
    const [, label, url] = link
    return url.startsWith('/') ? (
      <Link key={index} to={url} className={linkStyle}>{label}</Link>
    ) : (
      <a key={index} href={url} className={linkStyle}>{label}</a>
    )
  })

export default RichText
