export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) {
  const baseClasses = 'font-semibold rounded-lg transition-all duration-300 font-heading'

  const variantClasses = {
    primary: 'bg-brown text-white hover:bg-opacity-90 hover:shadow-soft disabled:bg-gray-400',
    secondary: 'border-2 border-brown text-brown hover:bg-brown hover:text-white disabled:border-gray-400 disabled:text-gray-400',
    outline: 'border-2 border-green text-green hover:bg-green hover:text-white disabled:border-gray-400 disabled:text-gray-400',
    danger: 'bg-red-500 text-white hover:bg-red-600 disabled:bg-gray-400',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
