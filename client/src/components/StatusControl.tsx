import { useState } from 'react'
import { updateStatus } from '../services/api'
import { STATUS_LABELS } from '../types/request'
import type { ServiceRequest, Status } from '../types/request'

interface Props {
  request: ServiceRequest
  onUpdated: (request: ServiceRequest) => void
}

function StatusControl({ request, onUpdated }: Props) {
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [failed, setFailed] = useState(false)

  async function change(status: Status) {
    if (status === request.status) return

    setSaving(true)
    setMessage('')
    setFailed(false)
    try {
      // Show what the server saved, not what we asked for.
      const updated = await updateStatus(request.id, status)
      onUpdated(updated)
      setMessage(`Status changed to ${STATUS_LABELS[updated.status]}.`)
    } catch {
      setFailed(true)
      setMessage('Could not change the status. Please try again.')
    }
    setSaving(false)
  }

  return (
    <div className="status-control">
      <h3>Change status</h3>
      <div className="status-options" role="group" aria-label="Change status">
        {(Object.keys(STATUS_LABELS) as Status[]).map((status) => (
          <button
            key={status}
            type="button"
            className="status-option"
            aria-pressed={status === request.status}
            disabled={saving}
            onClick={() => change(status)}
          >
            {STATUS_LABELS[status]}
          </button>
        ))}
      </div>
      <p className={failed ? 'status-message failed' : 'status-message'} role="status">
        {saving ? 'Saving...' : message}
      </p>
    </div>
  )
}

export default StatusControl