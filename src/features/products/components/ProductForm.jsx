import { useState } from 'react'

export function ProductForm({
  isSubmitting,
  submissionError,
  onSubmit,
}) {
  const [name, setName] = useState('')
  const [validationMessage, setValidationMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = name.trim()

    if (!trimmedName) {
      setValidationMessage('Product name is required.')
      return
    }

    setValidationMessage('')

    const result = await onSubmit(trimmedName)

    if (result.ok) {
      setName('')
    }
  }

  return (
    <section className="products-card" aria-labelledby="create-product-title">
      <div className="products-card__header">
        <h2 id="create-product-title">Create product</h2>
        <p>Add a single product by name.</p>
      </div>

      <form className="products-form" onSubmit={handleSubmit} noValidate>
        <label className="products-form__field" htmlFor="product-name">
          <span>Name</span>
          <input
            id="product-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="P1"
            disabled={isSubmitting}
          />
        </label>

        {(validationMessage || submissionError) && (
          <p className="products-form__error" role="alert">
            {validationMessage || submissionError}
          </p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create product'}
        </button>
      </form>
    </section>
  )
}
