/** The DevTrack mark: a short stretch of line ending at an open stop. */
export function Brand() {
  return (
    <span className="brand">
      <svg className="brand-mark" viewBox="0 0 34 14" width="34" height="14" aria-hidden="true">
        <path d="M3 7h22" stroke="currentColor" strokeWidth="4" />
        <circle cx="4" cy="7" r="4" fill="currentColor" />
        <circle cx="27" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="4" />
      </svg>
      DevTrack
    </span>
  )
}
