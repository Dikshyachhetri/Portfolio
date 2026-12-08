import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { projects } from '../lib/projects'
import './CaseStudy.css'

const BASE = import.meta.env.BASE_URL || '/'

/**
 * Case studies open as a sheet over the page you came from, not as a
 * full-screen takeover. The sheet can be expanded to fill the viewport,
 * and closes back to the background page (or /work on a direct link).
 */
export default function CaseStudy({ htmlFile }: { htmlFile: string }) {
  const src = BASE + htmlFile + '?embed=1'
  const { pathname, state } = useLocation()
  const navigate = useNavigate()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [full, setFull] = useState(false)

  const title = projects.find(project => project.path === pathname)?.title ?? 'Case study'

  const close = useCallback(() => {
    if (state?.backgroundLocation) navigate(-1)
    else navigate('/work')
  }, [state, navigate])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!dialog.open) dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const onCancel = (event: Event) => {
      event.preventDefault()
      if (full) setFull(false)
      else close()
    }

    dialog.addEventListener('cancel', onCancel)
    return () => dialog.removeEventListener('cancel', onCancel)
  }, [full, close])

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  return (
    <dialog
      ref={dialogRef}
      className={`case-modal${full ? ' case-modal--full' : ''}`}
      aria-label={`${title} case study`}
      onClick={onBackdropClick}
    >
      <header className="case-modal-bar">
        <p className="case-modal-id">
          <span className="case-modal-kicker">Case study</span>
          <span className="case-modal-title">{title}</span>
        </p>

        <div className="case-modal-actions">
          <button
            type="button"
            className="case-modal-btn"
            onClick={() => setFull(value => !value)}
            aria-pressed={full}
            aria-label={full ? 'Exit full screen' : 'Full screen'}
          >
            {full ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <span>{full ? 'Exit full screen' : 'Full screen'}</span>
          </button>

          <button
            type="button"
            className="case-modal-close"
            onClick={close}
            aria-label="Close case study"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <iframe className="case-modal-frame" src={src} title={`${title} case study`} />
    </dialog>
  )
}
