'use client';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  icon,
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-primary text-white hover:bg-opacity-90 focus:ring-primary shadow-sm hover:shadow-md active:scale-[0.98]',
    accent: 'bg-accent text-primary hover:bg-accent-dark focus:ring-accent shadow-cta hover:shadow-lg active:scale-[0.98]',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary active:scale-[0.98]',
    ghost: 'text-primary hover:bg-primary-light focus:ring-primary active:scale-[0.98]',
    boost: 'bg-boost text-white hover:bg-orange-600 focus:ring-boost shadow-lg boost-btn active:scale-[0.98]',
    danger: 'bg-danger text-white hover:bg-red-600 focus:ring-danger active:scale-[0.98]',
    success: 'bg-success text-white hover:bg-green-600 focus:ring-success active:scale-[0.98]',
    white: 'bg-white text-primary hover:bg-gray-50 border border-border shadow-sm focus:ring-primary active:scale-[0.98]',
  };

  const sizes = {
    xs: 'text-xs px-2 py-1 gap-1',
    sm: 'text-sm px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5',
    lg: 'text-base px-6 py-3',
    xl: 'text-lg px-8 py-4',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          Loading...
        </>
      ) : (
        <>
          {icon && <span>{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
}
