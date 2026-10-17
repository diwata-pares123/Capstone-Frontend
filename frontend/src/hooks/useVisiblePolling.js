import { useEffect, useRef } from 'react'

// Re-runs `callback` every `intervalMs` while the tab is actually visible,
// and once more immediately the moment it becomes visible again after being
// backgrounded -- so switching back to this tab always shows fresh data
// without waiting out a full interval. Paused entirely while hidden, so it
// never competes with the shared rate limit for a tab nobody's looking at.
// Used by the Payments views (Front Desk queue, Manager/BO/FD history) so
// new payment activity shows up without a manual page reload.
export function useVisiblePolling(callback, intervalMs) {
  const callbackRef = useRef(callback)
  callbackRef.current = callback

  useEffect(() => {
    let intervalId = null

    const start = () => {
      if (intervalId) return
      intervalId = setInterval(() => callbackRef.current(), intervalMs)
    }
    const stop = () => {
      if (!intervalId) return
      clearInterval(intervalId)
      intervalId = null
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        callbackRef.current()
        start()
      } else {
        stop()
      }
    }

    if (document.visibilityState === 'visible') start()
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      stop()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [intervalMs])
}
