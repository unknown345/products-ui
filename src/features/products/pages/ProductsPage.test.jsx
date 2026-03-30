import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ProductsPage } from './ProductsPage.jsx'

vi.mock('../api/productsApi.js', () => ({
  listProducts: vi.fn(),
  createProduct: vi.fn(),
}))

import { createProduct, listProducts } from '../api/productsApi.js'

describe('ProductsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('creates a product and shows it in the list', async () => {
    listProducts.mockResolvedValue([])
    createProduct.mockResolvedValue({ id: 1, name: 'P1' })

    const user = userEvent.setup()

    render(<ProductsPage />)

    await screen.findByText('No products yet.')

    await user.type(screen.getByLabelText('Name'), 'P1')
    await user.click(screen.getByRole('button', { name: 'Create product' }))

    expect(createProduct).toHaveBeenCalledWith({ name: 'P1' })
    expect(await screen.findByText('P1')).toBeInTheDocument()
    expect(screen.getByText('ID 1')).toBeInTheDocument()
  })

  it('blocks blank submissions in the form', async () => {
    listProducts.mockResolvedValue([])

    const user = userEvent.setup()

    render(<ProductsPage />)

    await waitFor(() => {
      expect(listProducts).toHaveBeenCalledTimes(1)
    })

    await user.click(screen.getByRole('button', { name: 'Create product' }))

    expect(createProduct).not.toHaveBeenCalled()
    expect(
      await screen.findByText('Product name is required.'),
    ).toBeInTheDocument()
  })
})
