import { PRIORITY_LABELS, PRIORITY_WEIGHT } from '../constants/issue'
import type { IssuePriority } from '../types/issue'

const BARS = [0, 1, 2, 3]

export function PriorityBadge({ priority }: { priority: IssuePriority }) {
  return (
    <span className={`priority priority-${priority}`}>
      <svg viewBox="0 0 15 12" width="15" height="12" aria-hidden="true" focusable="false">
        {BARS.map((bar) => (
          <rect
            key={bar}
            className={bar <= PRIORITY_WEIGHT[priority] ? 'bar-on' : 'bar-off'}
            x={bar * 4}
            y={9 - bar * 3}
            width="3"
            height={3 + bar * 3}
          />
        ))}
      </svg>
      <span>{PRIORITY_LABELS[priority]}</span>
    </span>
  )
}
