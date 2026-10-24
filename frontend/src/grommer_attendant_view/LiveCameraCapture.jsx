import { useState, useEffect, useRef } from 'react'
import { X, RefreshCw, Camera, Video, Check } from 'lucide-react'

const PHOTO_MAX_EDGE = 1200

// Prefer MP4 (plays everywhere, incl. iPhone); fall back to WebM
const pickVideoMime = () => {
  if (typeof MediaRecorder === 'undefined') return null
  return ['video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm']
    .find((type) => MediaRecorder.isTypeSupported(type)) || ''
}

const blobToDataUrl = (blob) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => resolve(reader.result)
  reader.onerror = () => reject(new Error('Could not read the recording.'))
  reader.readAsDataURL(blob)
})

// Full-screen in-app camera for Live Updates. Photos and clips are taken
// right now with the device camera — there's no gallery upload, so what the
// owner sees on Live Pet Tracking is genuinely live.
const LiveCameraCapture = ({ onCapture, onClose, maxVideoSeconds = 10, maxVideoBytes }) => {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const recorderRef = useRef(null)
  const chunksRef = useRef([])
  const timerRef = useRef(null)
  const [mode, setMode] = useState('photo')
  const [facing, setFacing] = useState('environment')
  const [error, setError] = useState('') // camera can't be used at all
  const [notice, setNotice] = useState('') // recoverable, camera stays open
  const [recording, setRecording] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [shot, setShot] = useState(null) // { mediaUrl, mediaType, mime }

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

  useEffect(() => () => {
    clearInterval(timerRef.current)
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
    stopStream()
  }, [])

  const takePhoto = () => {
    const video = videoRef.current
    if (!video?.videoWidth) return
    const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(video.videoWidth, video.videoHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(video.videoWidth * scale)
    canvas.height = Math.round(video.videoHeight * scale)
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
    setShot({ mediaUrl: canvas.toDataURL('image/jpeg', 0.8), mediaType: 'photo', mime: 'image/jpeg' })
  }

  const stopRecording = () => {
    clearInterval(timerRef.current)
    if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
    setRecording(false)
  }

  const startRecording = () => {
    const mime = pickVideoMime()
    if (mime === null || !streamRef.current) {
      setNotice('Video recording isn\'t supported in this browser — take a photo instead.')
      return
    }
    chunksRef.current = []
    setNotice('')
    const recorder = new MediaRecorder(streamRef.current, { ...(mime ? { mimeType: mime } : {}), videoBitsPerSecond: 900000 })
    recorder.ondataavailable = (e) => { if (e.data?.size) chunksRef.current.push(e.data) }
    recorder.onstop = async () => {
      const type = (recorder.mimeType || mime || 'video/webm').split(';')[0]
      const blob = new Blob(chunksRef.current, { type })
      if (maxVideoBytes && blob.size > maxVideoBytes) {
        setNotice(`That clip is too large (${(blob.size / 1024 / 1024).toFixed(1)} MB). Record a shorter one or take a photo.`)
        return
      }
      try {
        setShot({ mediaUrl: await blobToDataUrl(blob), mediaType: 'video', mime: type })
      } catch (err) {
        setNotice(err.message)
      }
    }
    recorderRef.current = recorder
    recorder.start()
    setRecording(true)
    setElapsed(0)
    const startedAt = Date.now()
    timerRef.current = setInterval(() => {
      const secs = Math.floor((Date.now() - startedAt) / 1000)
      setElapsed(secs)
      if (secs >= maxVideoSeconds) stopRecording()
    }, 250)
  }

  return (
    <div className="live-cam" role="dialog" aria-modal="true" aria-label="Live camera">
      <style>{`
        .live-cam { position: fixed; inset: 0; z-index: 4000; background: #000; display: flex; flex-direction: column; color: #fff; }
        .live-cam__top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: max(.75rem, env(safe-area-inset-top)) 1rem .75rem; }
        .live-cam__icon-btn { width: 42px; height: 42px; border-radius: 50%; border: 0; background: rgba(255,255,255,.14); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .live-cam__modes { display: flex; background: rgba(255,255,255,.14); border-radius: 999px; padding: 3px; }
        .live-cam__mode { border: 0; background: transparent; color: #fff; padding: .4rem .95rem; border-radius: 999px; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .live-cam__mode--active { background: #fff; color: #0b3c3f; }
        .live-cam__stage { flex: 1; min-height: 0; position: relative; display: flex; align-items: center; justify-content: center; }
        .live-cam__stage video, .live-cam__stage img { width: 100%; height: 100%; object-fit: contain; background: #000; }
        .live-cam__live { position: absolute; top: .75rem; left: 50%; transform: translateX(-50%); display: inline-flex; align-items: center; gap: .4rem; background: rgba(198,40,40,.9); padding: .25rem .7rem; border-radius: 999px; font-size: .78rem; font-weight: 800; letter-spacing: .5px; }
        .live-cam__live::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #fff; }
        .live-cam__notice { position: absolute; bottom: .75rem; left: 1rem; right: 1rem; text-align: center; background: rgba(0,0,0,.7); border-radius: 12px; padding: .6rem .8rem; font-size: .85rem; }
        .live-cam__error { max-width: 420px; text-align: center; padding: 1.5rem; line-height: 1.6; color: #ffd7d7; }
        .live-cam__bottom { display: flex; align-items: center; justify-content: space-around; padding: 1rem 1rem max(1.25rem, env(safe-area-inset-bottom)); }
        .live-cam__shutter { width: 74px; height: 74px; border-radius: 50%; border: 5px solid #fff; background: transparent; padding: 5px; cursor: pointer; }
        .live-cam__shutter span { display: block; width: 100%; height: 100%; border-radius: 50%; background: #fff; transition: all .2s; }
        .live-cam__shutter--video span { background: #e53935; }
        .live-cam__shutter--recording span { border-radius: 8px; transform: scale(.55); }
        .live-cam__shutter:disabled { opacity: .4; cursor: not-allowed; }
        .live-cam__spacer { width: 42px; }
        .live-cam__action { border: 0; border-radius: 999px; padding: .75rem 1.4rem; font: inherit; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: .4rem; }
        .live-cam__action--ghost { background: rgba(255,255,255,.14); color: #fff; }
        .live-cam__action--primary { background: #c9a96e; color: #061d1e; }
      `}</style>

      <div className="live-cam__top">
        <button type="button" className="live-cam__icon-btn" onClick={onClose} aria-label="Close camera"><X size={20} /></button>
        {!shot && (
          <div className="live-cam__modes">
            <button type="button" className={`live-cam__mode ${mode === 'photo' ? 'live-cam__mode--active' : ''}`} disabled={recording} onClick={() => setMode('photo')}><Camera size={14} /> Photo</button>
            <button type="button" className={`live-cam__mode ${mode === 'video' ? 'live-cam__mode--active' : ''}`} disabled={recording} onClick={() => setMode('video')}><Video size={14} /> Video</button>
          </div>
        )}
        <span className="live-cam__spacer" />
      </div>

      <div className="live-cam__stage">
        {error && !shot ? (
          <p className="live-cam__error">{error}</p>
        ) : shot ? (
          shot.mediaType === 'video'
            ? <video src={shot.mediaUrl} controls autoPlay playsInline />
            : <img src={shot.mediaUrl} alt="Captured update" />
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
        {notice && !shot && <span className="live-cam__notice">{notice}</span>}
        {recording && <span className="live-cam__live">REC {elapsed}s / {maxVideoSeconds}s</span>}
      </div>

      <div className="live-cam__bottom">
        {shot ? (
          <>
            <button type="button" className="live-cam__action live-cam__action--ghost" onClick={() => { setShot(null); setNotice('') }}><RefreshCw size={16} /> Retake</button>
            <button type="button" className="live-cam__action live-cam__action--primary" onClick={() => onCapture(shot)}><Check size={16} /> Use {shot.mediaType === 'video' ? 'Clip' : 'Photo'}</button>
          </>
        ) : (
          <>
            <button type="button" className="live-cam__icon-btn" disabled={recording || Boolean(error)} onClick={() => setFacing((f) => (f === 'environment' ? 'user' : 'environment'))} aria-label="Switch camera"><RefreshCw size={18} /></button>
            <button
              type="button"
              className={`live-cam__shutter ${mode === 'video' ? 'live-cam__shutter--video' : ''} ${recording ? 'live-cam__shutter--recording' : ''}`}
              disabled={Boolean(error)}
              onClick={() => { setNotice(''); if (mode === 'photo') takePhoto(); else if (recording) stopRecording(); else startRecording() }}
              aria-label={mode === 'photo' ? 'Take photo' : recording ? 'Stop recording' : 'Start recording'}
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
