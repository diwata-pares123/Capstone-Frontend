import { generateUpcA, isValidUpcA, printUpcLabels, upcCheckDigit, upcASvg, isPrintableBarcode, barcodeSvg } from './upcBarcode.js'

describe('upcBarcode', () => {
  it('computes the standard UPC-A check digit', () => {
    // 036000291452 is the textbook UPC-A example.
    expect(upcCheckDigit('03600029145')).toBe(2)
    expect(isValidUpcA('036000291452')).toBe(true)
    expect(isValidUpcA('036000291453')).toBe(false)
  })

  it('generates a valid 12-digit in-store code', () => {
    const code = generateUpcA()
    expect(code).toMatch(/^2\d{11}$/)
    expect(isValidUpcA(code)).toBe(true)
  })

  it('skips codes that already exist in the catalog', () => {
    const sequence = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]
    let i = 0
    const random = () => sequence[i++ % sequence.length]
    const first = '2' + '0'.repeat(10)
    const taken = first + upcCheckDigit(first)

    const code = generateUpcA([taken], random)

    expect(code).not.toBe(taken)
    expect(code.startsWith('25555555555')).toBe(true)
  })

  it('draws 30 bars for a UPC-A code and nothing for an invalid one', () => {
    const svg = upcASvg('036000291452')
    // Every UPC-A has 30 bars: 2+2+2 guard bars plus 2 per digit.
    expect(svg.match(/<rect x=/g)).toHaveLength(30)
    expect(svg).toContain('036000291452')
    expect(upcASvg('123')).toBe('')
  })

  describe('printUpcLabels', () => {
    const originalOpen = window.open
    afterEach(() => { window.open = originalOpen })

    it('prints one card per printable barcode (any format) and skips the rest', () => {
      const doc = { write: jest.fn(), close: jest.fn() }
      window.open = jest.fn(() => ({ document: doc }))

      const result = printUpcLabels([
        { barcode: '036000291452', name: 'Bowl <Booster>', sub: 'Food' },
        // The catalog's real seed format -- not UPC-A, still printable as Code 128.
        { barcode: 'PPH-F3H3EG', name: 'Real seed item' },
        { barcode: '', name: 'No barcode at all' },
      ])

      expect(result).toBe('ok')
      const html = doc.write.mock.calls[0][0]
      expect(html.match(/class="card"/g)).toHaveLength(2)
      expect(html).toContain('Bowl &lt;Booster&gt;')
      expect(html).toContain('Real seed item')
      expect(html).not.toContain('No barcode at all')
    })

    it('reports empty and blocked pop-ups', () => {
      window.open = jest.fn(() => null)
      expect(printUpcLabels([{ barcode: '' }])).toBe('empty')
      expect(window.open).not.toHaveBeenCalled()
      expect(printUpcLabels([{ barcode: '036000291452' }])).toBe('blocked')
    })
  })

  describe('Code 128 (barcodeSvg / isPrintableBarcode)', () => {
    it('accepts any printable-ASCII barcode_id, not just UPC-A', () => {
      expect(isPrintableBarcode('PPH-F3H3EG')).toBe(true)
      expect(isPrintableBarcode('036000291452')).toBe(true)
      expect(isPrintableBarcode('')).toBe(false)
      expect(isPrintableBarcode(null)).toBe(false)
      expect(isPrintableBarcode('a'.repeat(49))).toBe(false)
    })

    it('draws bars and the label text for a real seed barcode', () => {
      const svg = barcodeSvg('PPH-F3H3EG')
      expect(svg).toContain('<svg')
      expect(svg).toContain('PPH-F3H3EG')
      expect(svg.match(/<rect x=/g).length).toBeGreaterThan(0)
      expect(barcodeSvg('')).toBe('')
    })
  })
})
