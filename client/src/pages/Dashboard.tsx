import { Link, useLocation } from 'react-router-dom'
import DotArrow from '../components/DotArrow'
import RecentRequests from '../components/RecentRequests'
import RequestList from '../components/Requestlist'
import StateMessage from '../components/StateMessage'
import StatisticsCard from '../components/StatisticsCard'
import { useApi } from '../hooks/useApi'
import { getDashboard, listRequests } from '../services/api'

// Defined outside the component so its identity never changes (see useApi).
async function loadDashboard() {
  const [stats, requests] = await Promise.all([getDashboard(), listRequests()])
  return { stats, requests }
}

function Dashboard() {
  const { data, error, loading, retry } = useApi(loadDashboard)
    const location = useLocation()
    const createdId: number | undefined = location.state?.createdId
  return (
    <>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Every service request in one place.</p>
            {createdId !== undefined && (
        <p className="alert alert-success" role="status">
          Request #{createdId} was submitted.{' '}
          <Link to={`/requests/${createdId}`}>View it</Link>
        </p>
      )}
      {loading && (
        <section className="panel">
          <StateMessage title="Loading dashboard..." />
        </section>
      )}

      {error !== null && (
        <section className="panel">
          <StateMessage title="Could not load the dashboard." isError>
            <button type="button" className="btn btn-light" onClick={retry}>
              <DotArrow />
              Try again
            </button>
          </StateMessage>
        </section>
      )}

      {data && (
        <div className="stack">
          <dl className="panel stats">
            <StatisticsCard label="Total requests" value={data.stats.total} />
            <StatisticsCard label="Pending" value={data.stats.pending} />
            <StatisticsCard label="In progress" value={data.stats.in_progress} />
            <StatisticsCard label="Completed" value={data.stats.completed} />
          </dl>

          {data.requests.length === 0 ? (
            <section className="panel">
              <StateMessage title="No requests yet.">
                <Link to="/new" className="btn btn-dark">
                  <DotArrow />
                  Create the first one
                </Link>
              </StateMessage>
            </section>
          ) : (
            <>
              <section className="panel">
                <h2 className="panel-title">Recently submitted</h2>
                <RecentRequests requests={data.stats.recent} />
              </section>
              <section className="panel">
                <h2 className="panel-title">All requests</h2>
                <RequestList requests={data.requests} />
              </section>
            </>
          )}
        </div>
      )}
    </>
  )
}

export default Dashboard