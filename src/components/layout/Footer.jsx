import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.webp'
import { LEGAL_LINKS, MAIN_LINKS, SUPPORT_EMAIL } from '../../data/nav'
import { TOOLS } from '../../data/tools'

const COLUMNS = [
  { title: 'PrimeToolPro', links: MAIN_LINKS },
  { title: 'Tools', links: TOOLS.map(({ name, to }) => ({ label: name, to })) },
  { title: 'Legal', links: LEGAL_LINKS },
]

const Footer = () => (
  <footer className="bg-navy text-white">
    <div className="shell grid gap-10 py-14 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr] lg:py-20">
      <div className="sm:col-span-3 lg:col-span-1">
        <img
          src={logo}
          alt="PrimeToolPro"
          width="772"
          height="192"
          className="h-11 w-auto brightness-0 invert"
        />
        <p className="mt-5 max-w-xs text-white/75">Free online tools that run in your browser.</p>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-3 inline-block py-1 font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
        >
          {SUPPORT_EMAIL}
        </a>
      </div>

      {COLUMNS.map(({ title, links }) => (
        <nav key={title} aria-label={`${title} links`}>
          <h2 className="font-semibold">{title}</h2>
          <ul className="mt-3">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="inline-block py-1.5 text-white/75 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>

    <div className="shell">
      <p className="border-t border-white/15 py-6 text-sm text-white/70">
        © {new Date().getFullYear()} PrimeToolPro. All rights reserved.
      </p>
    </div>
  </footer>
)

export default Footer
