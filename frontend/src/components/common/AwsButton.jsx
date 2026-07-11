/**
 * AwsButton — AWS-style button with multiple visual variants.
 *
 * Props:
 *   variant: 'primary' | 'secondary' | 'danger' | 'ghost'   (default: 'secondary')
 *   children: React node — button label
 *   disabled: boolean
 *   className: string — additional Tailwind classes
 *   ...rest: all other native <button> props (onClick, type, etc.)
 */
export default function AwsButton({
  variant = 'secondary',
  children,
  disabled = false,
  className = '',
  ...rest
}) {
  /** Base styles shared by all variants */
  const base =
    'inline-flex items-center justify-center px-4 py-1.5 text-aws-sm font-semibold rounded-[4px] transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed';

  /** Variant-specific styles */
  const variants = {
    primary:
      'bg-aws-orange text-white hover:bg-aws-orange-hover focus:ring-aws-orange active:bg-[#c45e0a]',
    secondary:
      'bg-white text-aws-blue border border-aws-blue hover:bg-aws-blue-light focus:ring-aws-blue active:bg-blue-100',
    danger:
      'bg-aws-red text-white hover:bg-red-700 focus:ring-aws-red active:bg-red-800',
    ghost:
      'bg-transparent text-aws-blue border-none hover:bg-aws-blue-light focus:ring-aws-blue',
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.secondary} ${className}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
}
