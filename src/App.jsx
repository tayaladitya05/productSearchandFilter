import './App.css'
import { useMemo, useState } from 'react'
import { products } from './data/products'

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedId, setSelectedId] = useState(null)

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category))
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))]
  }, [])

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const matchesQuery = q.length === 0 || p.name.toLowerCase().includes(q)
      const matchesCategory = category === 'All' || p.category === category
      return matchesQuery && matchesCategory
    })
  }, [query, category])

  const selectedProduct = useMemo(() => {
    if (selectedId == null) return null
    return products.find((p) => p.id === selectedId) ?? null
  }, [selectedId])

  return (
    <div className="app">
      <header className="appHeader">
        <h1 className="title">Products</h1>
        <p className="subtitle">Showing: {filteredProducts.length}</p>
      </header>

      <section className="controls" aria-label="Search and filter">
        <label className="control">
          <span className="controlLabel">Search by name</span>
          <input
            className="controlInput"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search…"
          />
        </label>

        <label className="control">
          <span className="controlLabel">Filter by category</span>
          <select
            className="controlSelect"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <button
          className="controlButton"
          type="button"
          onClick={() => {
            setQuery('')
            setCategory('All')
            setSelectedId(null)
          }}
        >
          Reset
        </button>
      </section>

      <div className="content">
        <div className="productGrid" aria-label="Product list">
          {filteredProducts.length === 0 ? (
            <div className="emptyState">No products match your search.</div>
          ) : (
            filteredProducts.map((p) => {
              const isSelected = p.id === selectedId
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`productCard ${isSelected ? 'isSelected' : ''}`}
                  onClick={() => setSelectedId(p.id)}
                >
                  <div className="productName">{p.name}</div>
                  <div className="productMeta">
                    <span className="productCategory">{p.category}</span>
                    <span className="dot" aria-hidden="true">
                      ·
                    </span>
                    <span className="productPrice">{formatINR(p.price)}</span>
                  </div>
                </button>
              )
            })
          )}
        </div>

        <aside className="details" aria-label="Product details">
          {selectedProduct ? (
            <div className="detailsCard">
              <div className="detailsTitle">Details</div>
              <div className="detailsRow">
                <span className="detailsKey">Name</span>
                <span className="detailsValue">{selectedProduct.name}</span>
              </div>
              <div className="detailsRow">
                <span className="detailsKey">Category</span>
                <span className="detailsValue">{selectedProduct.category}</span>
              </div>
              <div className="detailsRow">
                <span className="detailsKey">Price</span>
                <span className="detailsValue">
                  {formatINR(selectedProduct.price)}
                </span>
              </div>
            </div>
          ) : (
            <div className="detailsPlaceholder">Click a product to view details.</div>
          )}
        </aside>
      </div>
    </div>
  )
}

export default App
