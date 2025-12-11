const BASE_PATH = typeof __BASE_PATH__ !== 'undefined' ? __BASE_PATH__ : '/'
const BACKEND_URL = window.location.origin // Same origin in production, backend proxied via docker network

function getApiUrl(path) {
  const basePath = BASE_PATH.endsWith('/') ? BASE_PATH.slice(0, -1) : BASE_PATH
  return `${basePath}${path}`
}

export async function getHealth() {
  try {
    const response = await fetch(getApiUrl('/api/health'))
    if (!response.ok) {
      throw new Error('Failed to fetch health')
    }
    return response.json()
  } catch (err) {
    throw new Error(`Unable to reach the API: ${err.message}`)
  }
}
