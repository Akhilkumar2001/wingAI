// ─── Browser-Based Device Fingerprint ───────────────────────────────────────
// Used when running in a web browser (not Electron).
// Electron uses node's os module via IPC for a real hardware-based ID.

const STORAGE_KEY = 'wingai_machine_id'

export async function generateBrowserFingerprint() {
  const components = [
    navigator.userAgent,
    navigator.language,
    screen.colorDepth,
    `${screen.width}x${screen.height}`,
    new Date().getTimezoneOffset(),
    navigator.hardwareConcurrency || 'unknown',
    navigator.platform || 'unknown',
  ].join('|')

  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(components))
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export function getDeviceLabel() {
  const ua = navigator.userAgent
  if (ua.includes('Mac')) return `Browser (macOS)`
  if (ua.includes('Windows')) return `Browser (Windows)`
  if (ua.includes('Linux')) return `Browser (Linux)`
  return `Browser (${navigator.platform})`
}

export function getPlatform() {
  const ua = navigator.userAgent
  if (ua.includes('Mac')) return 'darwin'
  if (ua.includes('Windows')) return 'win32'
  if (ua.includes('Linux')) return 'linux'
  return 'web'
}

// Get or generate machine ID — persists in localStorage
export async function getMachineId() {
  // If running inside Electron, use IPC
  if (window.electronAPI?.getMachineId) {
    const id = await window.electronAPI.getMachineId()
    localStorage.setItem(STORAGE_KEY, id)
    return id
  }

  // Browser fallback
  let id = localStorage.getItem(STORAGE_KEY)
  if (!id) {
    id = await generateBrowserFingerprint()
    localStorage.setItem(STORAGE_KEY, id)
  }
  return id
}

export async function getDeviceInfo() {
  // If running inside Electron, use IPC
  if (window.electronAPI?.getDeviceInfo) {
    return await window.electronAPI.getDeviceInfo()
  }

  // Browser fallback
  return {
    machineId: await getMachineId(),
    deviceLabel: getDeviceLabel(),
    platform: getPlatform(),
    hostname: window.location.hostname,
  }
}
