import type { IssueStatus } from '../types/issue'

const STOPS: { status: IssueStatus; x: number }[] = [
  { status: 'todo', x: 5 },
  { status: 'in_progress', x: 20 },
  { status: 'done', x: 35 },
]

/** Draws where an issue is on the To Do → In Progress → Done line. Decorative; pair it with a text label. */
export function StatusGlyph({ status }: { status: IssueStatus }) {
  const current = STOPS.findIndex((stop) => stop.status === status)
  return (
    <svg
      className={`status-glyph status-glyph-${status}`}
      viewBox="0 0 40 12"
      width="40"
      height="12"
      aria-hidden="true"
      focusable="false"
    >
      <path className="glyph-rail" d="M5 6h30" />
      <path className="glyph-travelled" d={`M5 6H${STOPS[current].x}`} />
      {STOPS.map((stop, index) =>
        index === current ? (
          <circle key={stop.status} className="glyph-current" cx={stop.x} cy="6" r="4" />
        ) : (
          <circle
            key={stop.status}
            className={index < current ? 'glyph-passed' : 'glyph-ahead'}
            cx={stop.x}
            cy="6"
            r="2.25"
          />
        ),
      )}
    </svg>
  )
}
