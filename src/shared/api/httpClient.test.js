import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { request } from './httpClient.js'

describe('httpClient.request', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('sends JSON requests and returns parsed JSON responses', async () => {
    fetch.mockResolvedValue({
      ok: true,
      status: 200,
      headers: {
        get: vi.fn().mockReturnValue('application/json'),
      },
      json: vi.fn().mockResolvedValue([{ id: 1, name: 'P1' }]),
    })

    const response = await request('/api/v1/products', {
      method: 'POST',
      body: { name: 'P1' },
    })

    expect(fetch).toHaveBeenCalledWith('http://localhost:8080/api/v1/products', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: 'P1' }),
    })
    expect(response).toEqual([{ id: 1, name: 'P1' }])
  })

  it('returns null for successful non-json responses', async () => {
    fetch.mockResolvedValue({
      ok: true,
      status: 204,
      headers: {
        get: vi.fn().mockReturnValue('text/plain'),
      },
      json: vi.fn(),
    })

    const response = await request('/health', { method: 'GET' })

    expect(response).toBeNull()
  })

  it('uses the API error message payload when present', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 400,
      headers: {
        get: vi.fn().mockReturnValue('application/json'),
      },
      json: vi.fn().mockResolvedValue({
        message: 'Product name is required.',
      }),
    })

    await expect(request('/api/v1/products', { method: 'GET' })).rejects.toThrow(
      'Product name is required.',
    )
  })

  it('falls back to a default message for unexpected failures', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 500,
      headers: {
        get: vi.fn().mockReturnValue('application/json'),
      },
      json: vi.fn().mockResolvedValue({}),
    })

    await expect(request('/api/v1/products', { method: 'GET' })).rejects.toThrow(
      'We are currently experiencing technical difficulties. Please try again later.',
    )
  })

  it('falls back to a generic message for network failures', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(request('/api/v1/products', { method: 'GET' })).rejects.toThrow(
      'We are currently experiencing technical difficulties. Please try again later.',
    )
  })
})
