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
    <div className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-3 sm:gap-10 sm:py-14 lg:grid-cols-[1.6fr_1fr_1.3fr_1fr] lg:py-20">
      <div className="col-span-2 sm:col-span-3 lg:col-span-1">
        <img
          src={logo}
          alt="PrimeToolPro"
          width="772"
          height="192"
          className="h-9 w-auto sm:h-11 brightness-0 invert"
        />
        <p className="mt-3 max-w-xs sm:mt-5 text-white/75">Free online tools that run in your browser.</p>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-3 inline-block py-1 font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white"
        >
          {SUPPORT_EMAIL}
        </a>
      </div>

      {COLUMNS.map(({ title, links }) => (
        <nav key={title} aria-label={`${title} links`} className={title === 'PrimeToolPro' ? 'row-span-2 sm:row-span-1' : ''}>
          <h2 className="font-semibold">{title}</h2>
          <ul className="mt-1.5 sm:mt-3">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="inline-block py-1.5 text-[15px] text-white/75 sm:text-base hover:text-white">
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
