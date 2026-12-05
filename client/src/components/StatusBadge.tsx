import { STATUS_LABELS } from '../types/request'
import type { Status } from '../types/request'

function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`badge badge-${status.toLowerCase()}`}>
      {STATUS_LABELS[status]}
    </span>
  )
}

export default StatusBadge