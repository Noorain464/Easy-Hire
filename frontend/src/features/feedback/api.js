const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

async function readResponse(response) {
  const payload = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(payload.message || 'Unable to connect to the feedback service. Please try again later.')
  }
  return payload
}

export async function getPublicFeedback() {
  const response = await fetch(`${apiBaseUrl}/feedback`)
  return readResponse(response)
}

export async function submitFeedback(feedback) {
  const response = await fetch(`${apiBaseUrl}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(feedback),
  })
  return readResponse(response)
}
