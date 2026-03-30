import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProductList } from './ProductList.jsx'

describe('ProductList', () => {
  it('shows a loading state', () => {
    render(<ProductList products={[]} isLoading loadError="" />)

    expect(screen.getByText('Loading products...')).toBeInTheDocument()
  })

  it('shows a load error', () => {
    render(
      <ProductList
        products={[]}
        isLoading={false}
        loadError="Unable to load products."
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Unable to load products.',
    )
  })

  it('shows an empty state when there are no products', () => {
    render(<ProductList products={[]} isLoading={false} loadError="" />)

    expect(screen.getByText('No products yet.')).toBeInTheDocument()
  })

  it('renders returned products', () => {
    render(
      <ProductList
        products={[
          { id: 1, name: 'P1' },
          { id: 2, name: 'P2' },
        ]}
        isLoading={false}
        loadError=""
      />,
    )

    expect(screen.getByRole('list', { name: 'Products' })).toBeInTheDocument()
    expect(screen.getByText('P1')).toBeInTheDocument()
    expect(screen.getByText('ID 1')).toBeInTheDocument()
    expect(screen.getByText('P2')).toBeInTheDocument()
    expect(screen.getByText('ID 2')).toBeInTheDocument()
  })
})
