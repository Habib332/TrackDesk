import { Link } from 'react-router-dom'
import type { ServiceRequest } from '../types/request'
import StatusBadge from './StatusBadge'

function RecentRequests({ requests }: { requests: ServiceRequest[] }) {
  return (
    <ul className="recent-list">
      {requests.map((request) => (
        <li key={request.id}>
          <Link to={`/requests/${request.id}`} className="recent-row">
            <span className="request-id">#{request.id}</span>
            <span className="recent-title">{request.title}</span>
            <StatusBadge status={request.status} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default RecentRequests