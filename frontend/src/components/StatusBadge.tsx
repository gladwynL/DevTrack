import { STATUS_LABELS } from '../constants/issue'
import type { IssueStatus } from '../types/issue'
import { StatusGlyph } from './StatusGlyph'

export function StatusBadge({ status }: { status: IssueStatus }) {
  return (
    <span className="status">
      <StatusGlyph status={status} />
      <span>{STATUS_LABELS[status]}</span>
    </span>
  )
}
