import { ProductForm } from '../components/ProductForm.jsx'
import { ProductList } from '../components/ProductList.jsx'
import { useProducts } from '../hooks/useProducts.js'

export function ProductsPage() {
  const {
    products,
    isLoading,
    loadError,
    isSubmitting,
    submissionError,
    submitProduct,
  } = useProducts()

  return (
    <section className="products-layout" aria-label="Products page">
      <ProductForm
        isSubmitting={isSubmitting}
        submissionError={submissionError}
        onSubmit={submitProduct}
      />
      <ProductList
        products={products}
        isLoading={isLoading}
        loadError={loadError}
      />
    </section>
  )
}
