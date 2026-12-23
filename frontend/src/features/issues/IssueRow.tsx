import type { Issue } from '../../types/issue'
import type { User } from '../../types/user'
import { StatusBadge } from '../../components/StatusBadge'
import { PriorityBadge } from '../../components/PriorityBadge'
import { Button } from '../../components/Button'
import { Initials } from '../../components/Initials'
import { HistoryIcon, PencilIcon, TrashIcon } from '../../components/Icons'
import { formatDate, formatDateTime } from '../../utils/formatDate'

interface IssueRowProps {
  issue: Issue
  assignee: User | null
  onEdit: () => void
  onDelete: () => void
  onViewActivity: () => void
  deleting: boolean
}

export function IssueRow({
  issue,
  assignee,
  onEdit,
  onDelete,
  onViewActivity,
  deleting,
}: IssueRowProps) {
  const titleId = `issue-${issue.id}-title`

  return (
    <li className={`issue-row issue-row-${issue.status}`}>
      <span id={titleId} className="issue-title">
        {issue.title}
      </span>
      <StatusBadge status={issue.status} />
      <PriorityBadge priority={issue.priority} />
      <span className={assignee ? 'issue-assignee' : 'issue-assignee issue-unassigned'}>
        {assignee && <Initials name={assignee.display_name} />}
        <span className="issue-assignee-name">
          {assignee ? assignee.display_name : 'Unassigned'}
        </span>
      </span>
      <time
        className="issue-updated"
        dateTime={issue.updated_at}
        title={formatDateTime(issue.updated_at)}
      >
        <span className="issue-updated-label">Updated </span>
        {formatDate(issue.updated_at)}
      </time>
      <div className="issue-row-actions">
        <Button
          type="button"
          variant="quiet"
          title="Activity"
          aria-describedby={titleId}
          onClick={onViewActivity}
        >
          <HistoryIcon />
          <span className="action-label">Activity</span>
        </Button>
        <Button
          type="button"
          variant="quiet"
          title="Edit"
          aria-describedby={titleId}
          onClick={onEdit}
        >
          <PencilIcon />
          <span className="action-label">Edit</span>
        </Button>
        <Button
          type="button"
          variant="quiet"
          className="btn-quiet-danger"
          title="Delete"
          aria-describedby={titleId}
          onClick={onDelete}
          disabled={deleting}
        >
          <TrashIcon />
          <span className="action-label">{deleting ? 'Deleting…' : 'Delete'}</span>
        </Button>
      </div>
    </li>
  )
}
