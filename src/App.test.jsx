import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App.jsx'

vi.mock('./features/products/pages/ProductsPage.jsx', () => ({
  ProductsPage: () => <div>Products page content</div>,
}))

describe('App', () => {
  it('renders the app shell and products page', () => {
    render(<App />)

    expect(screen.getByText('Products')).toBeInTheDocument()
    expect(
      screen.getByText('Product management platform to create and list products.'),
    ).toBeInTheDocument()
    expect(screen.getByText('Products page content')).toBeInTheDocument()
  })
})
