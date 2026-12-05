import { Link } from 'react-router-dom'
import { CATEGORY_LABELS } from '../types/request'
import type { ServiceRequest } from '../types/request'
import StatusBadge from './StatusBadge'

// A row on wide screens, a card on narrow ones (see index.css).
function RequestCard({ request }: { request: ServiceRequest }) {
  const created = new Date(request.created_at).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <li>
      <Link to={`/requests/${request.id}`} className="request-row">
        <span className="request-id">#{request.id}</span>
        <span className="request-title">{request.title}</span>
        <span>{CATEGORY_LABELS[request.category]}</span>
        <span>{request.submitted_by}</span>
        <StatusBadge status={request.status} />
        <time dateTime={request.created_at}>{created}</time>
      </Link>
    </li>
  )
}

export default RequestCard