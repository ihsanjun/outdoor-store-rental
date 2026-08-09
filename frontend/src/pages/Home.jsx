import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../services/api'
import ProductCard from '../components/ui/ProductCard'

function Home() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get('/categories'),
          api.get('/products', { params: { per_page: 8 } }),
        ])
        setCategories(catRes.data.data)
        setProducts(prodRes.data.data.items)
      } catch (err) {
        console.error('Failed to fetch home data:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-stone-50 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-zinc-900">
              Petualanganmu
              <span className="text-emerald-600"> Dimulai</span>
              <br />
              Di Sini
            </h1>
            <p className="mt-6 text-lg text-zinc-600 leading-relaxed max-w-xl">
              Toko dan rental perlengkapan gunung terpercaya. Dari tenda hingga sepatu hiking,
              kami siap melengkapi setiap langkah petualanganmu.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Lihat Produk
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                to="/products?type=sewa"
                className="inline-flex items-center gap-2 border border-zinc-200 text-zinc-700 hover:bg-zinc-50 px-8 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Sewa Perlengkapan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Kategori */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900">Kategori</h2>
            <p className="text-zinc-600 mt-2">Temukan perlengkapan berdasarkan kategori</p>
          </div>
          <Link
            to="/products"
            className="hidden sm:inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-900 font-medium transition-colors"
          >
            Lihat Semua
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-stone-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category_id=${cat.id}`}
                className="group bg-white rounded-xl border border-zinc-200 p-6 text-center hover:border-emerald-800/30 hover:shadow-md transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-emerald-800/10 flex items-center justify-center mb-3 group-hover:bg-emerald-800/20 transition-colors">
                  <svg className="w-7 h-7 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15l6-6m0 0l6 6m-6-6v12" />
                  </svg>
                </div>
                <h3 className="font-semibold text-zinc-900 group-hover:text-emerald-800 transition-colors text-sm">
                  {cat.name}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">{cat.products_count} produk</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Produk Terbaru */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900">Produk Terbaru</h2>
              <p className="text-zinc-600 mt-2">Koleksi perlengkapan outdoor terbaru</p>
            </div>
            <Link
              to="/products"
            className="hidden sm:inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-900 font-medium transition-colors"
            >
              Lihat Semua
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-80 bg-stone-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              Lihat Semua Produk
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
