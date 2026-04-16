import { Link } from 'react-router-dom'

const variantClasses = {
  primary: 'bg-brand-red text-white hover:bg-brand-dark focus-visible:ring-brand-red/30',
  secondary: 'border border-brand-red bg-white text-brand-red hover:bg-state-red focus-visible:ring-brand-red/20',
  blue: 'bg-action-blue text-white hover:bg-blue-700 focus-visible:ring-action-blue/30',
  green: 'bg-action-green text-white hover:bg-emerald-700 focus-visible:ring-action-green/30',
  light: 'bg-white text-brand-red hover:bg-slate-100 focus-visible:ring-white/40',
  'light-outline':
    'border border-white bg-transparent text-white hover:bg-white/10 focus-visible:ring-white/30',
}

function sharedClasses(className = '') {
  return `inline-flex items-center justify-center whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold leading-none transition duration-200 focus-visible:outline-none focus-visible:ring-4 ${className}`
}

function Button({ children, variant = 'primary', to, href, className = '', type = 'button', ...props }) {
  const classes = sharedClasses(`${variantClasses[variant]} ${className}`)

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
