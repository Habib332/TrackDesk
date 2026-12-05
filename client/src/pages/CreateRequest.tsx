import { useNavigate } from 'react-router-dom'
import RequestForm from '../components/RequestForm'
import type { ServiceRequest } from '../types/request'

function CreateRequest() {
  const navigate = useNavigate()

  function handleCreated(request: ServiceRequest) {
    // The dashboard reads this to show the success message.
    navigate('/', { state: { createdId: request.id } })
  }

  return (
    <>
      <h1 className="page-title">New request</h1>
      <p className="page-subtitle">Tell us what you need help with.</p>
      <section className="panel panel-narrow">
                <h2 className="two-tone">
          Describe the problem. <span>We will track it from here.</span>
        </h2>
        <RequestForm onCreated={handleCreated} />
      </section>
    </>
  )
}

export default CreateRequest