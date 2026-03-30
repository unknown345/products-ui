import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../../../shared/api/httpClient.js', () => ({
  request: vi.fn(),
}))

import { request } from '../../../shared/api/httpClient.js'
import { createProduct, listProducts } from './productsApi.js'

describe('productsApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lists products with a GET request, forwards the abort signal, and unwraps the products', async () => {
    const signal = new AbortController().signal
    request.mockResolvedValue({
      products: [{ id: 1, name: 'P1' }],
      count: 1,
    })

    const products = await listProducts(signal)

    expect(request).toHaveBeenCalledWith('/api/v1/products', {
      method: 'GET',
      signal,
    })
    expect(products).toEqual([{ id: 1, name: 'P1' }])
  })

  it('creates a product with a POST request', () => {
    createProduct({ name: 'P1' })

    expect(request).toHaveBeenCalledWith('/api/v1/products', {
      method: 'POST',
      body: { name: 'P1' },
    })
  })
})
