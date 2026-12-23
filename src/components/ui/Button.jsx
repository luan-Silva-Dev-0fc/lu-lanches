const VARIANTS = {
  primary:
    'bg-brand text-white hover:bg-brand-hover focus-visible:outline-brand',
  secondary:
    'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 focus-visible:outline-slate-400',
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  const variantClasses = VARIANTS[variant] ?? VARIANTS.primary

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
