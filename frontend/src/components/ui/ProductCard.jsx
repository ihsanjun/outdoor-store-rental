import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  const isSewa = product.type === 'sewa'

  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[4/3] bg-stone-100 relative overflow-hidden">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg className="w-16 h-16 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
            style={{ backgroundColor: isSewa ? '#7A8B5A' : '#2F5D50' }}
        >
          {isSewa ? 'Sewa' : 'Jual'}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-zinc-900 group-hover:text-emerald-800 transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-zinc-600 mt-1 line-clamp-1">{product.category?.name}</p>
        <p className="text-lg font-bold text-emerald-800 mt-2">
          Rp{product.price.toLocaleString('id-ID')}
        </p>
      </div>
    </Link>
  )
}

export default ProductCard
