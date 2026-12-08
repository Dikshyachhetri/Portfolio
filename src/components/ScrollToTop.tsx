import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, state } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    // Case studies open as a sheet over the current page, so leave the
    // background where it is. POP keeps the browser's own scroll position
    // when closing the sheet or using back/forward.
    if (navigationType === 'POP') return
    if (state?.backgroundLocation) return
    window.scrollTo(0, 0)
  }, [pathname, navigationType, state])

  return null
}
