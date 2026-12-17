import { useState } from 'react'
import { motion } from 'motion/react'
import { Link, NavLink } from 'react-router-dom'
import { collapse } from '../../animations/animation'
import logo from '../../assets/images/logo.webp'
import { MAIN_LINKS } from '../../data/nav'
import { AnimatedIcon, MenuIcon, XIcon } from '../../icons/icons'
import Button from '../common/Button'

const desktopLink = ({ isActive }) =>
  `border-b-2 py-1 text-[15px] font-medium transition-colors hover:text-brand ${
    isActive ? 'border-brand text-brand' : 'border-transparent text-ink'
  }`

const mobileLink = ({ isActive }) =>
  `block border-b border-line py-3.5 text-lg font-medium ${
    isActive ? 'text-brand' : 'text-ink'
  }`

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <div className="shell flex h-14 sm:h-16 items-center justify-between gap-6 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Link to="/" onClick={close} className="shrink-0 justify-self-start">
          <img src={logo} alt="PrimeToolPro home" width="772" height="192" className="h-8 w-auto sm:h-9 lg:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {MAIN_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} className={desktopLink}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden justify-self-end lg:block">
          <Button to="/amazon-fba-profit-calculator" size="sm">
            Open calculator
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          className="-mr-2 grid size-11 cursor-pointer place-items-center lg:hidden"
        >
          <AnimatedIcon key={isOpen} icon={isOpen ? XIcon : MenuIcon} size={26} />
        </button>
      </div>

      <motion.nav
        {...collapse(isOpen)}
        id="mobile-menu"
        aria-label="Mobile"
        inert={!isOpen}
        className="absolute inset-x-0 top-full overflow-hidden bg-white shadow-xl shadow-navy/10 lg:hidden"
      >
        <div className="shell pt-2 pb-6">
          {MAIN_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close} className={mobileLink}>
              {label}
            </NavLink>
          ))}
          <Button to="/amazon-fba-profit-calculator" onClick={close} className="mt-6 w-full">
            Open calculator
          </Button>
        </div>
      </motion.nav>
    </header>
  )
}

export default Header
