export function OrionLogo({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="15" stroke="hsl(199 89% 48%)" strokeWidth="1.5" />
      <circle cx="16" cy="8" r="2" fill="hsl(199 89% 48%)" />
      <circle cx="10" cy="14" r="1.5" fill="hsl(199 89% 68%)" />
      <circle cx="22" cy="14" r="1.5" fill="hsl(199 89% 68%)" />
      <circle cx="12" cy="20" r="1.8" fill="hsl(199 89% 48%)" />
      <circle cx="20" cy="20" r="1.8" fill="hsl(199 89% 48%)" />
      <circle cx="16" cy="25" r="1.2" fill="hsl(199 89% 68%)" />
      <line x1="16" y1="8" x2="10" y2="14" stroke="hsl(199 89% 48%)" strokeWidth="0.5" opacity="0.5" />
      <line x1="16" y1="8" x2="22" y2="14" stroke="hsl(199 89% 48%)" strokeWidth="0.5" opacity="0.5" />
      <line x1="10" y1="14" x2="12" y2="20" stroke="hsl(199 89% 48%)" strokeWidth="0.5" opacity="0.5" />
      <line x1="22" y1="14" x2="20" y2="20" stroke="hsl(199 89% 48%)" strokeWidth="0.5" opacity="0.5" />
      <line x1="12" y1="20" x2="16" y2="25" stroke="hsl(199 89% 48%)" strokeWidth="0.5" opacity="0.5" />
      <line x1="20" y1="20" x2="16" y2="25" stroke="hsl(199 89% 48%)" strokeWidth="0.5" opacity="0.5" />
    </svg>
  )
}
