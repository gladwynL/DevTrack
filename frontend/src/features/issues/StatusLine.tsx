import { STATUS_OPTIONS } from '../../constants/issue'
import type { Issue } from '../../types/issue'

/** The project's issues spread along the To Do → In Progress → Done line, each stretch sized by its share. */
export function StatusLine({ issues }: { issues: Issue[] }) {
  return (
    <ul className="status-line" aria-label="Issues by status">
      {STATUS_OPTIONS.map((option) => {
        const count = issues.filter((issue) => issue.status === option.value).length
        return (
          <li
            key={option.value}
            className={`status-stretch status-stretch-${option.value}`}
            style={{ flexGrow: count }}
          >
            <span className="status-stretch-count">{count}</span>
            <span className="status-stretch-label">{option.label}</span>
          </li>
        )
      })}
    </ul>
  )
}
