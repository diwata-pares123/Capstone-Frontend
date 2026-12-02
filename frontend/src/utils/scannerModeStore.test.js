import { getScannerMode, setScannerMode } from './scannerModeStore.js'

describe('scannerModeStore', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('persists the selected scanner mode for later views', () => {
    setScannerMode('kennel')

    expect(getScannerMode()).toBe('kennel')
  })

  it('falls back to the pet scanner for unsupported stored values', () => {
    localStorage.setItem('pawsitive_staff_scanner_mode', JSON.stringify('invalid'))

    expect(getScannerMode()).toBe('pet')
  })

  it('falls back to the pet scanner when the removed product barcode mode was saved', () => {
    localStorage.setItem('pawsitive_staff_scanner_mode', JSON.stringify('product'))

    expect(getScannerMode()).toBe('pet')
  })
})
