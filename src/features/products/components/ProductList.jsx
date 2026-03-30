export function ProductList({ products, isLoading, loadError }) {
  return (
    <section className="products-card" aria-labelledby="product-list-title">
      <div className="products-card__header">
        <h2 id="product-list-title">Product list</h2>
        <p>List of Products.</p>
      </div>

      {isLoading && <p className="products-card__status">Loading products...</p>}

      {!isLoading && loadError && (
        <p className="products-card__error" role="alert">
          {loadError}
        </p>
      )}

      {!isLoading && !loadError && products.length === 0 && (
        <p className="products-card__status">No products yet.</p>
      )}

      {!isLoading && !loadError && products.length > 0 && (
        <ul className="product-list" aria-label="Products">
          {products.map((product) => (
            <li key={product.id} className="product-list__item">
              <span className="product-list__name">{product.name}</span>
              <span className="product-list__meta">ID {product.id}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
