import { createLocalStore } from './localStore.js'

const VALID_SCANNER_MODES = ['pet', 'product', 'kennel']
const scannerModeStore = createLocalStore('pawsitive_staff_scanner_mode', 'pet')

const normalizeScannerMode = (mode) => (
  VALID_SCANNER_MODES.includes(mode) ? mode : 'pet'
)

export const getScannerMode = () => normalizeScannerMode(scannerModeStore.get())

export const setScannerMode = (mode) => scannerModeStore.set(normalizeScannerMode(mode))

export const subscribeToScannerMode = (callback) => scannerModeStore.subscribe(callback)
