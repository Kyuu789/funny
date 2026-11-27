interface Props {
  className?: string
}

export default function Cloud({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 200 90" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 64c-10 0-18-8-18-18s8-18 18-18c3-13 14-22 28-22 15 0 27 11 29 25 11 1 20 10 20 21 0 6-5 12-12 12z"
        stroke="rgba(90,112,88,.38)"
        strokeWidth="1.2"
      />
    </svg>
  )
}
