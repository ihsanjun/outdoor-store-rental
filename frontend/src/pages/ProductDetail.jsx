import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../contexts/CartContext'

function ProductDetail() {
  const { id } = useParams()
  const { addItem } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square bg-stone-100 rounded-2xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-stone-100 rounded-lg w-3/4 animate-pulse" />
            <div className="h-6 bg-stone-100 rounded-lg w-1/4 animate-pulse" />
            <div className="h-20 bg-stone-100 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center py-20 text-zinc-400">
        <p className="text-lg font-medium">Produk tidak ditemukan</p>
        <Link to="/products" className="text-emerald-800 hover:underline mt-2 inline-block">
          Kembali ke produk
        </Link>
      </div>
    )
  }

  const isSewa = product.type === 'sewa'

  function handleAdd() {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-600 mb-8">
        <Link to="/" className="hover:text-emerald-800 transition-colors">Home</Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link to="/products" className="hover:text-emerald-800 transition-colors">Produk</Link>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-zinc-900">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Image */}
        <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-32 h-32 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: isSewa ? '#7A8B5A' : '#2F5D50' }}
            >
              {isSewa ? 'Sewa' : 'Jual'}
            </span>
            {product.category && (
              <Link
                to={`/products?category_id=${product.category.id}`}
                className="text-sm text-emerald-800 hover:underline"
              >
                {product.category.name}
              </Link>
            )}
          </div>

          <h1 className="text-3xl font-bold text-zinc-900 mb-2">{product.name}</h1>
          <p className="text-3xl font-bold text-emerald-800 mb-6">
            Rp{product.price.toLocaleString('id-ID')}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <div className={`flex items-center gap-1.5 text-sm ${product.stock > 0 ? 'text-zinc-600' : 'text-red-500'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={product.stock > 0 ? 'M5 13l4 4L19 7' : 'M6 18L18 6M6 6l12 12'} />
              </svg>
              {product.stock > 0 ? `Stok: ${product.stock}` : 'Stok Habis'}
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-6 mb-8">
            <h2 className="font-semibold text-zinc-900 mb-2">Deskripsi</h2>
            <p className="text-zinc-600 leading-relaxed">
              {product.description || 'Tidak ada deskripsi untuk produk ini.'}
            </p>
          </div>

          <button
            onClick={handleAdd}
            disabled={product.stock < 1}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl ${
              added
                ? 'bg-zinc-700'
                : product.stock < 1
                  ? 'bg-zinc-300 cursor-not-allowed'
                  : 'bg-emerald-800 hover:bg-emerald-900 hover:-translate-y-0.5'
            }`}
          >
            {added ? (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Ditambahkan!
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                Tambah ke Keranjang
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
