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

// SVG markup for the barcode (a string, so a print window can use it too).
export const upcASvg = (code, { moduleWidth = 2, barHeight = 70 } = {}) => {
  if (!isValidUpcA(code)) return ''
  const modules = upcModules(code)
  const quiet = 9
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

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]))

// Opens a print window with a sheet of barcode labels, laid out like the
// kennel QR sheet (3 dashed cards per row). `labels` is [{ barcode, name, sub }].
// Labels without a valid UPC-A are left out.
// Returns 'blocked' if pop-ups are blocked, 'empty' if nothing could be printed, else 'ok'.
export const printUpcLabels = (labels, title = 'Inventory barcodes') => {
  const cards = labels
    .filter((label) => isValidUpcA(label.barcode))
    .map((label) => `
    <div class="card">
      <div class="code">${upcASvg(label.barcode)}</div>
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
