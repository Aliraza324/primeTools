import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  outline: 'border-2 border-line text-ink hover:border-brand hover:text-brand',
  outlineLight: 'border-2 border-white/30 text-white hover:border-white hover:bg-white/10',
  white: 'bg-white text-brand hover:bg-navy hover:text-white',
}

const SIZES = {
  sm: 'min-h-11 px-5 text-[15px]',
  md: 'min-h-12 px-6 text-[15px] sm:min-h-13 sm:px-7 sm:text-base',
}

// `to` renders a router link, `href` a plain link, neither renders a button.
const Button = ({ to, href, variant = 'primary', size = 'md', className = '', ...props }) => {
  const classes = `inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-lg text-center font-semibold transition-colors ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  if (to) return <Link to={to} className={classes} {...props} />
  if (href) return <a href={href} className={classes} {...props} />
  return <button type="button" className={classes} {...props} />
}

export default Button
