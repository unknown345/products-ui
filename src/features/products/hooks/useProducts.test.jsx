import { act, renderHook, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../api/productsApi.js', () => ({
  createProduct: vi.fn(),
  listProducts: vi.fn(),
}))

import { createProduct, listProducts } from '../api/productsApi.js'
import { useProducts } from './useProducts.js'

describe('useProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('loads products on mount', async () => {
    listProducts.mockResolvedValue([{ id: 1, name: 'P1' }])

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(listProducts).toHaveBeenCalledTimes(1)
    expect(result.current.products).toEqual([{ id: 1, name: 'P1' }])
    expect(result.current.loadError).toBe('')
  })

  it('stores a load error when fetching products fails', async () => {
    listProducts.mockRejectedValue(new Error('Unable to load products.'))

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    expect(result.current.products).toEqual([])
    expect(result.current.loadError).toBe('Unable to load products.')
  })

  it('submits a product and appends it to the list', async () => {
    listProducts.mockResolvedValue([{ id: 1, name: 'P1' }])
    createProduct.mockResolvedValue({ id: 2, name: 'P2' })

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    let submitResult
    await act(async () => {
      submitResult = await result.current.submitProduct('P2')
    })

    expect(createProduct).toHaveBeenCalledWith({ name: 'P2' })
    expect(submitResult).toEqual({ ok: true })
    expect(result.current.products).toEqual([
      { id: 1, name: 'P1' },
      { id: 2, name: 'P2' },
    ])
    expect(result.current.submissionError).toBe('')
    expect(result.current.isSubmitting).toBe(false)
  })

  it('stores a submission error when create fails', async () => {
    listProducts.mockResolvedValue([])
    createProduct.mockRejectedValue(new Error('Unable to create product.'))

    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false)
    })

    let submitResult
    await act(async () => {
      submitResult = await result.current.submitProduct('P1')
    })

    expect(submitResult).toEqual({
      ok: false,
      error: 'Unable to create product.',
    })
    expect(result.current.products).toEqual([])
    expect(result.current.submissionError).toBe('Unable to create product.')
    expect(result.current.isSubmitting).toBe(false)
  })
})
