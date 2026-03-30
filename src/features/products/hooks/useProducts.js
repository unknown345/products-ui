import { useEffect, useState } from 'react'
import { createProduct, listProducts } from '../api/productsApi.js'

export function useProducts() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      setIsLoading(true)
      setLoadError('')

      try {
        const nextProducts = await listProducts(controller.signal)
        setProducts(nextProducts)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setLoadError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [])

  async function submitProduct(name) {
    setIsSubmitting(true)
    setSubmissionError('')

    try {
      const createdProduct = await createProduct({ name })
      setProducts((currentProducts) => [...currentProducts, createdProduct])

      return { ok: true }
    } catch (error) {
      setSubmissionError(error.message)
      return { ok: false, error: error.message }
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    products,
    isLoading,
    loadError,
    isSubmitting,
    submissionError,
    submitProduct,
  }
}
