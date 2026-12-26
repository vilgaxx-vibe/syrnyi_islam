export function Logo({ className = 'size-10' }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-control bg-cheese ${className}`}>
      <svg viewBox="0 0 24 24" fill="none" className="size-3/5" aria-hidden="true">
        <path
          d="M3 16.5L13.5 5.5C17.5 6.8 20.5 10.2 21 14.5V18.5C21 19.05 20.55 19.5 20 19.5H4C3.45 19.5 3 19.05 3 18.5V16.5Z"
          fill="#FFFDF8"
          stroke="#2A1700"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="10.5" cy="14.5" r="1.5" fill="#F59E0B" />
        <circle cx="15.5" cy="12" r="1.2" fill="#F59E0B" />
        <circle cx="16.5" cy="16" r="1" fill="#F59E0B" />
      </svg>
    </span>
  )
}
