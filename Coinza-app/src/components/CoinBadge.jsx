export function CoinBadge({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-9 w-9 rounded-xl',
    md: 'h-11 w-11 rounded-xl',
    lg: 'h-16 w-16 rounded-2xl sm:h-[72px] sm:w-[72px]',
  }

  return (
    <div
      className={`relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden border border-[#F5C443]/55 bg-[#0B0418] shadow-[0_8px_24px_-8px_rgba(245,196,67,0.55)] ${sizes[size] || sizes.md} ${className}`}
    >
      <img
        src="/coinza-logo.jpg"
        alt="COINZA logo"
        className="h-full w-full object-cover"
      />
    </div>
  )
}
