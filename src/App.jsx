import './App.css'
import { ProductsPage } from './features/products/pages/ProductsPage.jsx'

function App() {
  return (
    <div className="app-shell">
      <header className="app-shell__header">
        <div>
          <h1>Products</h1>
          <p className="app-shell__copy">
            Product management platform to create and list products.
          </p>
        </div>
      </header>

      <main className="app-shell__content">
        <ProductsPage />
      </main>
    </div>
  )
}

export default App
