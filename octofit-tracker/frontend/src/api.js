const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()
export const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : null

export function getRecords(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.results)) return payload.results
  if (Array.isArray(payload?.items)) return payload.items
  return payload ? [payload] : []
}

export async function fetchRecords(component, signal) {
  if (!apiBaseUrl) {
    return { records: [], error: 'Set VITE_CODESPACE_NAME in .env.local to connect to the API.' }
  }
  try {
    const response = await fetch(`${apiBaseUrl}/${component}/`, { signal })
    if (!response.ok) throw new Error(`Request failed (${response.status})`)
    return { records: getRecords(await response.json()), error: null }
  } catch (error) {
    if (error.name === 'AbortError') throw error
    return { records: [], error: error.message || 'Unable to reach the API.' }
  }
}