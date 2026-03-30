import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ProductForm } from './ProductForm.jsx'

describe('ProductForm', () => {
  it('submits a trimmed product name and clears the field on success', async () => {
    const onSubmit = vi.fn().mockResolvedValue({ ok: true })
    const user = userEvent.setup()

    render(
      <ProductForm
        isSubmitting={false}
        submissionError=""
        onSubmit={onSubmit}
      />,
    )

    const input = screen.getByLabelText('Name')

    await user.type(input, '  P1  ')
    await user.click(screen.getByRole('button', { name: 'Create product' }))

    expect(onSubmit).toHaveBeenCalledWith('P1')
    expect(input).toHaveValue('')
  })

  it('blocks blank submissions with a validation message', async () => {
    const onSubmit = vi.fn()
    const user = userEvent.setup()

    render(
      <ProductForm
        isSubmitting={false}
        submissionError=""
        onSubmit={onSubmit}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Create product' }))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Product name is required.',
    )
  })

  it('shows backend submission errors and disables input while submitting', () => {
    render(
      <ProductForm
        isSubmitting
        submissionError="Unable to create product."
        onSubmit={vi.fn()}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Unable to create product.',
    )
    expect(screen.getByLabelText('Name')).toBeDisabled()
    expect(
      screen.getByRole('button', { name: 'Creating...' }),
    ).toBeDisabled()
  })
})
