// UPC-A (GTIN-12) helpers for the Manager/Owner "Add Supply" form: create a
// barcode for an item that arrived without one, and draw it so it can be
// printed and stuck on the shelf/bin.
//
// Generated codes start with "2", the GS1 prefix set aside for in-store use.
// That keeps them from clashing with a real manufacturer's barcode.
// The backend still has the final say on uniqueness when the item is saved.

export const UPC_LENGTH = 12

const L_CODES = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const R_CODES = L_CODES.map((code) => code.replace(/[01]/g, (bit) => (bit === '0' ? '1' : '0')))

// Check digit for the first 11 digits: odd positions (1st, 3rd, ...) x3,
// plus the even positions, rounded up to the next multiple of 10.
export const upcCheckDigit = (first11) => {
  const sum = first11.split('').reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 3 : 1), 0)
  return (10 - (sum % 10)) % 10
}

export const isValidUpcA = (code) =>
  typeof code === 'string' && /^\d{12}$/.test(code) && upcCheckDigit(code.slice(0, 11)) === Number(code[11])

// Makes a new in-store UPC-A that isn't in `existingBarcodes`.
// `random` can be swapped out in tests.
export const generateUpcA = (existingBarcodes = [], random = Math.random) => {
  const taken = new Set(existingBarcodes.filter(Boolean).map(String))
  for (let attempt = 0; attempt < 50; attempt += 1) {
    let body = '2'
    for (let i = 0; i < 10; i += 1) body += Math.floor(random() * 10)
    const code = body + upcCheckDigit(body)
    if (!taken.has(code)) return code
  }
  throw new Error('Could not generate a unique barcode. Please try again.')
}

// 95 bar/space modules: start guard, 6 left digits, middle guard, 6 right digits, end guard.
const upcModules = (code) =>
  '101' +
  code.slice(0, 6).split('').map((d) => L_CODES[d]).join('') +
  '01010' +
  code.slice(6).split('').map((d) => R_CODES[d]).join('') +
  '101'

// Renders a run-length-encoded module string ('1'/'0') as SVG bars + label.
const drawBarsSvg = (modules, code, { moduleWidth = 2, barHeight = 70, quiet = 9 } = {}) => {
  const width = (modules.length + quiet * 2) * moduleWidth
  const textSize = 14
  const height = barHeight + textSize + 6
  let bars = ''
  // One rect per bar (a run of adjacent dark modules).
  for (let i = 0; i < modules.length; i += 1) {
    if (modules[i] !== '1') continue
    let run = 1
    while (modules[i + run] === '1') run += 1
    bars += `<rect x="${(quiet + i) * moduleWidth}" y="0" width="${run * moduleWidth}" height="${barHeight}"/>`
    i += run - 1
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Barcode ${code}">` +
    `<rect width="${width}" height="${height}" fill="#fff"/>` +
    `<g fill="#000">${bars}</g>` +
    `<text x="${width / 2}" y="${barHeight + textSize + 2}" text-anchor="middle" font-family="monospace" font-size="${textSize}" letter-spacing="2" fill="#000">${code}</text>` +
    '</svg>'
}

// SVG markup for the barcode (a string, so a print window can use it too).
export const upcASvg = (code, opts = {}) => {
  if (!isValidUpcA(code)) return ''
  return drawBarsSvg(upcModules(code), code, { ...opts, quiet: 9 })
}

// --- Code 128 (Subset B) ---
// Most items already carry a real barcode_id that isn't a GS1 UPC-A (the
// catalog's own seed scheme is "PPH-XXXXXX", alphanumeric). Code 128 is the
// standard symbology for exactly this case -- arbitrary internal SKUs -- and
// it's already one of the formats the attendant-view scanner decodes
// (BarcodeFormat.CODE_128 in GrommerAttendantView.jsx). So this is what
// "Print all barcodes" / "Print label" actually draws for any item's
// barcode_id, whatever format it's in; isValidUpcA/generateUpcA above stay
// only for the "Generate" button's brand-new-item case.
//
// Pattern table below is copied verbatim from this project's own
// @zxing/library dependency (Code128Reader.CODE_PATTERNS) -- the same table
// the live scanner decodes against -- so encode and decode share one source
// of truth. Verified with a round-trip encode -> zxing-decode test.
const CODE_PATTERNS = [
  [2, 1, 2, 2, 2, 2], [2, 2, 2, 1, 2, 2], [2, 2, 2, 2, 2, 1], [1, 2, 1, 2, 2, 3],
  [1, 2, 1, 3, 2, 2], [1, 3, 1, 2, 2, 2], [1, 2, 2, 2, 1, 3], [1, 2, 2, 3, 1, 2],
  [1, 3, 2, 2, 1, 2], [2, 2, 1, 2, 1, 3], [2, 2, 1, 3, 1, 2], [2, 3, 1, 2, 1, 2],
  [1, 1, 2, 2, 3, 2], [1, 2, 2, 1, 3, 2], [1, 2, 2, 2, 3, 1], [1, 1, 3, 2, 2, 2],
  [1, 2, 3, 1, 2, 2], [1, 2, 3, 2, 2, 1], [2, 2, 3, 2, 1, 1], [2, 2, 1, 1, 3, 2],
  [2, 2, 1, 2, 3, 1], [2, 1, 3, 2, 1, 2], [2, 2, 3, 1, 1, 2], [3, 1, 2, 1, 3, 1],
  [3, 1, 1, 2, 2, 2], [3, 2, 1, 1, 2, 2], [3, 2, 1, 2, 2, 1], [3, 1, 2, 2, 1, 2],
  [3, 2, 2, 1, 1, 2], [3, 2, 2, 2, 1, 1], [2, 1, 2, 1, 2, 3], [2, 1, 2, 3, 2, 1],
  [2, 3, 2, 1, 2, 1], [1, 1, 1, 3, 2, 3], [1, 3, 1, 1, 2, 3], [1, 3, 1, 3, 2, 1],
  [1, 1, 2, 3, 1, 3], [1, 3, 2, 1, 1, 3], [1, 3, 2, 3, 1, 1], [2, 1, 1, 3, 1, 3],
  [2, 3, 1, 1, 1, 3], [2, 3, 1, 3, 1, 1], [1, 1, 2, 1, 3, 3], [1, 1, 2, 3, 3, 1],
  [1, 3, 2, 1, 3, 1], [1, 1, 3, 1, 2, 3], [1, 1, 3, 3, 2, 1], [1, 3, 3, 1, 2, 1],
  [3, 1, 3, 1, 2, 1], [2, 1, 1, 3, 3, 1], [2, 3, 1, 1, 3, 1], [2, 1, 3, 1, 1, 3],
  [2, 1, 3, 3, 1, 1], [2, 1, 3, 1, 3, 1], [3, 1, 1, 1, 2, 3], [3, 1, 1, 3, 2, 1],
  [3, 3, 1, 1, 2, 1], [3, 1, 2, 1, 1, 3], [3, 1, 2, 3, 1, 1], [3, 3, 2, 1, 1, 1],
  [3, 1, 4, 1, 1, 1], [2, 2, 1, 4, 1, 1], [4, 3, 1, 1, 1, 1], [1, 1, 1, 2, 2, 4],
  [1, 1, 1, 4, 2, 2], [1, 2, 1, 1, 2, 4], [1, 2, 1, 4, 2, 1], [1, 4, 1, 1, 2, 2],
  [1, 4, 1, 2, 2, 1], [1, 1, 2, 2, 1, 4], [1, 1, 2, 4, 1, 2], [1, 2, 2, 1, 1, 4],
  [1, 2, 2, 4, 1, 1], [1, 4, 2, 1, 1, 2], [1, 4, 2, 2, 1, 1], [2, 4, 1, 2, 1, 1],
  [2, 2, 1, 1, 1, 4], [4, 1, 3, 1, 1, 1], [2, 4, 1, 1, 1, 2], [1, 3, 4, 1, 1, 1],
  [1, 1, 1, 2, 4, 2], [1, 2, 1, 1, 4, 2], [1, 2, 1, 2, 4, 1], [1, 1, 4, 2, 1, 2],
  [1, 2, 4, 1, 1, 2], [1, 2, 4, 2, 1, 1], [4, 1, 1, 2, 1, 2], [4, 2, 1, 1, 1, 2],
  [4, 2, 1, 2, 1, 1], [2, 1, 2, 1, 4, 1], [2, 1, 4, 1, 2, 1], [4, 1, 2, 1, 2, 1],
  [1, 1, 1, 1, 4, 3], [1, 1, 1, 3, 4, 1], [1, 3, 1, 1, 4, 1], [1, 1, 4, 1, 1, 3],
  [1, 1, 4, 3, 1, 1], [4, 1, 1, 1, 1, 3], [4, 1, 1, 3, 1, 1], [1, 1, 3, 1, 4, 1],
  [1, 1, 4, 1, 3, 1], [3, 1, 1, 1, 4, 1], [4, 1, 1, 1, 3, 1], [2, 1, 1, 4, 1, 2],
  [2, 1, 1, 2, 1, 4], [2, 1, 1, 2, 3, 2], [2, 3, 3, 1, 1, 1, 2],
]
const CODE128_START_B = 104
const CODE128_STOP = 106

// Printable range for Code 128 Subset B (no FNC/subset switching needed --
// every barcode_id in this system is plain ASCII letters/digits/punctuation).
export const isPrintableBarcode = (code) =>
  typeof code === 'string' && code.length > 0 && code.length <= 48 &&
  Array.prototype.every.call(code, (ch) => {
    const c = ch.codePointAt(0)
    return c >= 32 && c <= 126
  })

const code128Modules = (code) => {
  const codes = [CODE128_START_B]
  for (const ch of code) codes.push(ch.codePointAt(0) - 32)
  let checksum = codes[0]
  for (let i = 1; i < codes.length; i += 1) checksum += codes[i] * i
  codes.push(checksum % 103, CODE128_STOP)

  let modules = ''
  let isBar = true
  for (const c of codes) {
    for (const w of CODE_PATTERNS[c]) {
      modules += (isBar ? '1' : '0').repeat(w)
      isBar = !isBar
    }
  }
  return modules
}

// SVG markup for any item's barcode_id, in whatever format it's actually in.
export const barcodeSvg = (code, opts = {}) => {
  if (!isPrintableBarcode(code)) return ''
  return drawBarsSvg(code128Modules(code), code, { ...opts, quiet: 10 })
}

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))

// Opens a print window with a sheet of barcode labels, laid out like the
// kennel QR sheet (3 dashed cards per row). `labels` is [{ barcode, name, sub }].
// Each barcode prints as Code 128 (see barcodeSvg) -- whatever format it's
// actually in. Labels with no barcode, or one outside printable ASCII, are
// left out.
// Returns 'blocked' if pop-ups are blocked, 'empty' if nothing could be printed, else 'ok'.
export const printUpcLabels = (labels, title = 'Inventory barcodes') => {
  const cards = labels
    .filter((label) => isPrintableBarcode(label.barcode))
    .map((label) => `
    <div class="card">
      <div class="code">${barcodeSvg(label.barcode)}</div>
      ${label.name ? `<div class="name">${escapeHtml(label.name)}</div>` : ''}
      ${label.sub ? `<div class="sub">${escapeHtml(label.sub)}</div>` : ''}
    </div>`)
    .join('')
  if (!cards) return 'empty'
  const win = window.open('', '_blank', 'width=900,height=700')
  if (!win) return 'blocked'
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 16px; }
      .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .card { border: 1.5px dashed #999; border-radius: 10px; padding: 12px; text-align: center; break-inside: avoid; }
      .code svg { width: 100%; max-width: 220px; height: auto; }
      .name { font-size: 15px; font-weight: 800; margin-top: 6px; color: #0b3c3f; }
      .sub { font-size: 12px; color: #555; }
      @media print { body { margin: 0; } }
    </style></head><body><div class="grid">${cards}</div>
    <script>window.onload = () => { window.focus(); window.print(); }<\/script></body></html>`)
  win.document.close()
  return 'ok'
}

// One label (the Print label button in the Add/Edit Supply forms).
// Returns false if pop-ups are blocked.
export const printUpcLabel = (code, itemName = '') =>
  printUpcLabels([{ barcode: code, name: itemName }], `Barcode ${code}`) !== 'blocked'
