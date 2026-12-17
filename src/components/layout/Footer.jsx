import { Link } from 'react-router-dom'
import logo from '../../assets/images/logo.webp'
import { LEGAL_LINKS, MAIN_LINKS, SUPPORT_EMAIL } from '../../data/nav'
import { AnimatedIcon, ArrowUpIcon } from '../../icons/icons'
import FooterTools from './FooterTools'
import PixelWordmark from './PixelWordmark'

const COLUMNS = [
  { title: 'Explore', links: MAIN_LINKS },
  { title: 'Legal', links: LEGAL_LINKS },
]

// A small square, like the ones in the logo, slides in next to the hovered link.
const linkClass =
  'relative inline-block py-1.5 text-[15px] text-white/75 transition-[color,translate] before:absolute before:top-1/2 before:-left-4 before:size-2 before:-translate-y-1/2 before:scale-0 before:rounded-[1px] before:bg-sky before:transition-[scale] hover:translate-x-4 hover:text-white hover:before:scale-100 motion-reduce:transition-none sm:text-base'

const Footer = () => (
  <footer className="overflow-hidden bg-navy text-white">
    <div className="shell grid grid-cols-2 gap-x-6 gap-y-9 pt-12 pb-10 sm:grid-cols-[1fr_1fr_auto] sm:pt-16 lg:grid-cols-[1.7fr_1fr_1fr_auto] lg:gap-x-10 lg:pt-20 lg:pb-14">
      <div className="col-span-2 sm:col-span-3 lg:col-span-1">
        <img src={logo} alt="PrimeToolPro" width="772" height="192" className="h-9 w-auto brightness-0 invert sm:h-11" />
        <p className="mt-4 max-w-[17ch] text-2xl leading-snug font-semibold tracking-tight sm:mt-6 sm:text-[1.75rem]">
          Free online tools that run in your browser.
        </p>
      </div>

      {COLUMNS.map(({ title, links }) => (
        <nav key={title} aria-label={`${title} links`}>
          <h2 className="font-semibold">{title}</h2>
          <ul className="mt-1.5 sm:mt-3">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}

      <div className="col-span-2 sm:col-span-1">
        <h2 className="font-semibold">Support</h2>
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="mt-1.5 inline-block py-1.5 font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white sm:mt-3"
        >
          {SUPPORT_EMAIL}
        </a>
        <p className="mt-1 text-[15px] text-white/75 sm:text-base">We reply within 24–48 hours.</p>
      </div>
    </div>

    <div className="shell">
      <FooterTools />
    </div>

    <PixelWordmark />

    <div className="shell mt-6 sm:mt-10">
      <div className="flex items-center justify-between gap-4 border-t border-white/15 py-4">
        <p className="text-sm text-white/75">© {new Date().getFullYear()} PrimeToolPro. All rights reserved.</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          data-icon-parent
          className="-mr-3 inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors hover:bg-white/10"
        >
          Back to top
          <AnimatedIcon icon={ArrowUpIcon} size={18} />
        </button>
      </div>
    </div>
  </footer>
)

export default Footer
