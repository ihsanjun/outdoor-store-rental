import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../services/api'
import ProductCard from '../components/ui/ProductCard'

function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [pagination, setPagination] = useState(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get('search') || '')

  const activeCategory = searchParams.get('category_id') || ''
  const activeType = searchParams.get('type') || ''
  const currentPage = searchParams.get('page') || '1'

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data.data)).catch(() => {})
  }, [])

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true)
      try {
        const params = { per_page: 12, page: currentPage }
        if (activeCategory) params.category_id = activeCategory
        if (activeType) params.type = activeType
        if (search) params.search = search

        const res = await api.get('/products', { params })
        setProducts(res.data.data.items)
        setPagination(res.data.data.pagination)
      } catch (err) {
        console.error('Failed to fetch products:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [activeCategory, activeType, currentPage, search])

  function updateFilter(key, value) {
    const params = new URLSearchParams(searchParams)
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    if (key !== 'page') params.delete('page')
    setSearchParams(params)
  }

  function handleSearch(e) {
    e.preventDefault()
    updateFilter('search', search)
  }

  function goToPage(page) {
    updateFilter('page', String(page))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900">Produk</h1>
        <p className="text-zinc-600 mt-2">Jelajahi koleksi perlengkapan outdoor kami</p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white rounded-xl border border-zinc-200 p-4 mb-8 space-y-4">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk..."
              className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
          >
            Cari
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { setSearchParams({}); setSearch('') }}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              !activeCategory && !activeType
                ? 'bg-emerald-800 text-white'
                : 'bg-stone-100 text-zinc-600 hover:bg-stone-200'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => updateFilter('type', activeType === 'jual' ? '' : 'jual')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeType === 'jual'
                ? 'bg-emerald-800 text-white'
                : 'bg-stone-100 text-zinc-600 hover:bg-stone-200'
            }`}
          >
            Jual
          </button>
          <button
            onClick={() => updateFilter('type', activeType === 'sewa' ? '' : 'sewa')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
               activeType === 'sewa'
                ? 'bg-emerald-800 text-white'
                : 'bg-stone-100 text-zinc-600 hover:bg-stone-200'
             }`}
          >
            Sewa
          </button>
          <span className="w-px bg-zinc-200 mx-1" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateFilter('category_id', activeCategory === String(cat.id) ? '' : String(cat.id))}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === String(cat.id)
                  ? 'bg-emerald-800 text-white'
                  : 'bg-stone-100 text-zinc-600 hover:bg-stone-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-80 bg-stone-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-zinc-400">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p className="text-lg font-medium">Produk tidak ditemukan</p>
          <p className="text-sm mt-1">Coba gunakan kata kunci atau filter lain</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.last_page > 1 && (
        <div className="flex items-center justify-center gap-2 mt-12">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage <= 1}
            className="px-4 py-2 rounded-lg border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Prev
          </button>
          {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                currentPage == page
                ? 'bg-emerald-800 text-white'
                : 'border border-zinc-200 text-zinc-600 hover:bg-stone-50'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => goToPage(Number(currentPage) + 1)}
            disabled={currentPage >= pagination.last_page}
            className="px-4 py-2 rounded-lg border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default Products
