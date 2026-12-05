import { useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DotArrow from '../components/DotArrow'
import StateMessage from '../components/StateMessage'
import StatusBadge from '../components/StatusBadge'
import StatusControl from '../components/StatusControl'
import { useApi } from '../hooks/useApi'
import { ApiError, getRequest } from '../services/api'
import { CATEGORY_LABELS } from '../types/request'
import type { ServiceRequest } from '../types/request'

function Details({ initial }: { initial: ServiceRequest }) {
  const [request, setRequest] = useState(initial)

  return (
    <article className="panel panel-narrow">
      <div className="details-head">
        <h2 className="panel-title">{request.title}</h2>
        <StatusBadge status={request.status} />
      </div>
      <p className="details-description">{request.description}</p>
      <dl className="details-list">
        <div>
          <dt>Request ID</dt>
          <dd>#{request.id}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{CATEGORY_LABELS[request.category]}</dd>
        </div>
        <div>
          <dt>Submitted by</dt>
          <dd>{request.submitted_by}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>
            <time dateTime={request.created_at}>
              {new Date(request.created_at).toLocaleString(undefined, {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </time>
          </dd>
        </div>
      </dl>
      <StatusControl request={request} onUpdated={setRequest} />
    </article>
  )
}

function RequestLoader({ id }: { id: string }) {
  const load = useCallback(() => {
    // Something like /requests/abc can never exist, so don't ask the server.
    if (!/^\d+$/.test(id)) return Promise.reject(new ApiError(404, {}))
    return getRequest(Number(id))
  }, [id])
  const { data, error, loading, retry } = useApi(load)
  const notFound = error instanceof ApiError && error.status === 404

  return (
    <>
      <h1 className="page-title">Request #{id}</h1>
      <p className="page-subtitle">Full details and status.</p>

      {loading && (
        <section className="panel panel-narrow">
          <StateMessage title="Loading request..." />
        </section>
      )}

      {error !== null && (
        <section className="panel panel-narrow">
          <StateMessage
            title={notFound ? 'Request not found.' : 'Could not load the request.'}
            isError
          >
            {!notFound && (
              <button type="button" className="btn btn-light" onClick={retry}>
                <DotArrow />
                Try again
              </button>
            )}
          </StateMessage>
        </section>
      )}

      {data && <Details initial={data} />}

      <p className="center">
        <Link to="/" className="btn btn-light back-link">
          <DotArrow />
          Back to dashboard
        </Link>
      </p>
    </>
  )
}

function RequestDetails() {
  const { id = '' } = useParams()
  // The key resets all state when the URL changes to another request.
  return <RequestLoader key={id} id={id} />
}

export default RequestDetails