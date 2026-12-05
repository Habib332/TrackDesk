import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Without this, a new page keeps the previous page's scroll position.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop