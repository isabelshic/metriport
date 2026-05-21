export default function MetriportMark({ size = 26 }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" width={size} height={size}>
      <path
        d="M8 30 L8 11 L14 11 L20 22 L26 11 L32 11 L32 30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />
      <circle cx="20" cy="22" r="2.25" fill="#8B5CF6" />
    </svg>
  )
}
