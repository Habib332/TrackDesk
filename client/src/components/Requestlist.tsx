import type { ServiceRequest } from '../types/request'
import RequestCard from './RequestCard'

function RequestList({ requests }: { requests: ServiceRequest[] }) {
  return (
    <>
      <div className="request-head" aria-hidden="true">
        <span>ID</span>
        <span>Title</span>
        <span>Category</span>
        <span>Submitted by</span>
        <span>Status</span>
        <span>Created</span>
      </div>
      <ul className="request-list">
        {requests.map((request) => (
          <RequestCard key={request.id} request={request} />
        ))}
      </ul>
    </>
  )
}

export default RequestList