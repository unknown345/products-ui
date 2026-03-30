import { appConfig } from '../../app/config.js'

const TECHNICAL_DIFFICULTIES_MESSAGE =
  'We are currently experiencing technical difficulties. Please try again later.'

async function parseResponse(response) {
  const contentType = response.headers.get('content-type') ?? ''

  if (!contentType.includes('application/json')) {
    return null
  }

  return response.json()
}

function createErrorMessage(response, payload) {
  if (response.status >= 500) {
    return TECHNICAL_DIFFICULTIES_MESSAGE
  }

  if (payload?.detail) {
    return payload.detail
  }

  if (payload?.message) {
    return payload.message
  }

  if (response.status === 400) {
    return 'The request could not be processed.'
  }

  return TECHNICAL_DIFFICULTIES_MESSAGE
}

export async function request(path, options = {}) {
  const { body, headers, ...restOptions } = options

  let response

  try {
    response = await fetch(`${appConfig.apiBaseUrl}${path}`, {
      ...restOptions,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }

    throw new Error(TECHNICAL_DIFFICULTIES_MESSAGE)
  }

  const payload = await parseResponse(response)

  if (!response.ok) {
    throw new Error(createErrorMessage(response, payload))
  }

  return payload
}
