import { useState } from 'react'
import { scanBarcode } from '../services/posService.js'
import { useAuth } from '../contexts/AuthContext.jsx'

const PosScanPage = () => {
  const { accessToken } = useAuth()
  const [barcode, setBarcode] = useState('')
  const [serviceRequestId, setServiceRequestId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [scanning, setScanning] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setResult(null)

    if (!accessToken) {
      setError('You must be logged in to scan.')
      return
    }
    if (!barcode.trim() || !serviceRequestId.trim()) {
      setError('Barcode and service request ID are required.')
      return
    }

    setScanning(true)
    try {
      const data = await scanBarcode({
        token: accessToken,
        barcode: barcode.trim(),
        service_request_id: serviceRequestId.trim(),
        quantity_used: Number(quantity),
      })
      setResult(data)
    } catch (err) {
      setError(err.message || 'Scan failed.')
    } finally {
      setScanning(false)
    }
  }

  return (
    <div className="pos-scan-page" style={{ padding: '2rem' }}>
      <h2>POS Barcode Scan</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
        <input
          type="text"
          placeholder="Barcode"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
        />
        <input
          type="text"
          placeholder="Service Request ID"
          value={serviceRequestId}
          onChange={(e) => setServiceRequestId(e.target.value)}
        />
        <input
          type="number"
          min={1}
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button type="submit" disabled={scanning}>
          {scanning ? 'Scanning…' : 'Scan & Bill'}
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
      {result && (
        <div style={{ marginTop: '1rem' }}>
          <p><strong>Item:</strong> {result.item_name}</p>
          <p><strong>Deducted:</strong> {result.deducted_quantity}</p>
          <p><strong>Remaining Stock:</strong> {result.remaining_stock}</p>
          <p><strong>Billed Amount:</strong> ₱{result.billing?.amount_added}</p>
        </div>
      )}
    </div>
  )
}

export default PosScanPage
