import { useState, useEffect, useRef } from 'react'
import { X, RefreshCw, Camera, Check } from 'lucide-react'

const PHOTO_MAX_EDGE = 1200

// Full-screen in-app camera for Live Updates. Photos are taken right now
// with the device camera — there's no gallery upload, so what the owner
// sees on Live Pet Tracking is genuinely live. Photo-only by design (the
// real backend's live-updates endpoint only accepts image mimes) -- video
// capture used to live here too, removed entirely rather than left dead.
const LiveCameraCapture = ({ onCapture, onClose }) => {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [facing, setFacing] = useState('environment')
  const [error, setError] = useState('') // camera can't be used at all
  const [shot, setShot] = useState(null) // { mediaUrl, mime }

  const stopStream = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }

  useEffect(() => {
    if (shot) return undefined
    let cancelled = false
    setError('')
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('This browser can\'t open the camera. Use a phone browser over a secure (https) connection.')
      return undefined
    }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false })
      .then((stream) => {
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return }
        streamRef.current = stream
        if (videoRef.current) videoRef.current.srcObject = stream
      })
      .catch((err) => {
        if (cancelled) return
        setError(err?.name === 'NotAllowedError'
          ? 'Camera permission was denied. Allow camera access in your browser settings to send live updates.'
          : 'No camera found on this device. Live updates have to be taken with the device camera.')
      })
    return () => { cancelled = true; stopStream() }
  }, [facing, shot])

  useEffect(() => () => stopStream(), [])

  const takePhoto = () => {
    const video = videoRef.current
    if (!video?.videoWidth) return
    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(video.videoWidth, video.videoHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(video.videoWidth * scale)
    canvas.height = Math.round(video.videoHeight * scale)
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
    setShot({ mediaUrl: canvas.toDataURL('image/jpeg', 0.8), mime: 'image/jpeg' })
  }

  return (
    <div className="live-cam" role="dialog" aria-modal="true" aria-label="Live camera">
      <style>{`
        .live-cam { position: fixed; inset: 0; z-index: 4000; background: #000; display: flex; flex-direction: column; color: #fff; }
        .live-cam__top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: max(.75rem, env(safe-area-inset-top)) 1rem .75rem; }
        .live-cam__icon-btn { width: 42px; height: 42px; border-radius: 50%; border: 0; background: rgba(255,255,255,.14); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .live-cam__stage { flex: 1; min-height: 0; position: relative; display: flex; align-items: center; justify-content: center; }
        .live-cam__stage video, .live-cam__stage img { width: 100%; height: 100%; object-fit: contain; background: #000; }
        .live-cam__error { max-width: 420px; text-align: center; padding: 1.5rem; line-height: 1.6; color: #ffd7d7; }
        .live-cam__bottom { display: flex; align-items: center; justify-content: space-around; padding: 1rem 1rem max(1.25rem, env(safe-area-inset-bottom)); }
        .live-cam__shutter { width: 74px; height: 74px; border-radius: 50%; border: 5px solid #fff; background: transparent; padding: 5px; cursor: pointer; }
        .live-cam__shutter span { display: block; width: 100%; height: 100%; border-radius: 50%; background: #fff; transition: all .2s; }
        .live-cam__shutter:disabled { opacity: .4; cursor: not-allowed; }
        .live-cam__spacer { width: 42px; }
        .live-cam__action { border: 0; border-radius: 999px; padding: .75rem 1.4rem; font: inherit; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: .4rem; }
        .live-cam__action--ghost { background: rgba(255,255,255,.14); color: #fff; }
        .live-cam__action--primary { background: #c9a96e; color: #061d1e; }
      `}</style>

      <div className="live-cam__top">
        <button type="button" className="live-cam__icon-btn" onClick={onClose} aria-label="Close camera"><X size={20} /></button>
        <span className="live-cam__spacer" />
      </div>

      <div className="live-cam__stage">
        {error && !shot ? (
          <p className="live-cam__error">{error}</p>
        ) : shot ? (
          <img src={shot.mediaUrl} alt="Captured update" />
        ) : (
          <video
            ref={(el) => {
              videoRef.current = el
              if (el && streamRef.current && el.srcObject !== streamRef.current) el.srcObject = streamRef.current
            }}
            autoPlay
            playsInline
            muted
          />
        )}
      </div>

      <div className="live-cam__bottom">
        {shot ? (
          <>
            <button type="button" className="live-cam__action live-cam__action--ghost" onClick={() => setShot(null)}><RefreshCw size={16} /> Retake</button>
            <button type="button" className="live-cam__action live-cam__action--primary" onClick={() => onCapture(shot)}><Check size={16} /> Use Photo</button>
          </>
        ) : (
          <>
            <button type="button" className="live-cam__icon-btn" disabled={Boolean(error)} onClick={() => setFacing((f) => (f === 'environment' ? 'user' : 'environment'))} aria-label="Switch camera"><RefreshCw size={18} /></button>
            <button
              type="button"
              className="live-cam__shutter"
              disabled={Boolean(error)}
              onClick={takePhoto}
              aria-label="Take photo"
            >
              <span />
            </button>
            <span className="live-cam__spacer" />
          </>
        )}
      </div>
    </div>
  )
}

export default LiveCameraCapture
