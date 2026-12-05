import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import CreateRequest from './pages/CreateRequest'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import RequestDetails from './pages/RequestDetails'
import ScrollToTop from './components/ScrollToTop'
function App() {
  return (
    <>
          <ScrollToTop />
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/new" element={<CreateRequest />} />
          <Route path="/requests/:id" element={<RequestDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App