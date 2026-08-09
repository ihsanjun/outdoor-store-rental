import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

function Cart() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <svg className="w-20 h-20 mx-auto text-zinc-300 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">Keranjang Kosong</h1>
        <p className="text-zinc-600 mb-6">Belum ada produk di keranjangmu</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold transition-all"
        >
          Mulai Belanja
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-zinc-900 mb-8">Keranjang ({totalItems})</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product_id}
              className="bg-white rounded-xl border border-zinc-200 p-4 flex items-center gap-4"
            >
              <div className="w-20 h-20 rounded-xl bg-emerald-700 flex-shrink-0 flex items-center justify-center">
                <svg className="w-8 h-8 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15l6-6m0 0l6 6m-6-6v12" />
                </svg>
              </div>

              <div className="flex-1 min-w-0">
                <Link
                  to={`/products/${item.product_id}`}
                  className="font-semibold text-zinc-900 hover:text-emerald-800 transition-colors line-clamp-1"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-zinc-600 mt-0.5">
                  Rp{item.price.toLocaleString('id-ID')}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-zinc-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                      className="p-1.5 hover:bg-stone-50 transition-colors"
                    >
                      <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="px-3 text-sm font-medium text-zinc-900 min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                      className="p-1.5 hover:bg-stone-50 transition-colors"
                    >
                      <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product_id)}
                    className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="font-semibold text-zinc-900">
                  Rp{(item.price * item.quantity).toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6 h-fit sticky top-24">
          <h2 className="font-semibold text-zinc-900 mb-4">Ringkasan Belanja</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Total Barang</span>
              <span>{totalItems} item</span>
            </div>
            <div className="flex justify-between text-zinc-600">
              <span>Total Harga</span>
              <span className="text-zinc-900 font-semibold">
                Rp{totalPrice.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
          <Link
            to="/checkout"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-3 rounded-xl font-semibold transition-all"
          >
            Lanjut ke Checkout
          </Link>
          <Link
            to="/products"
            className="mt-3 w-full inline-flex items-center justify-center gap-2 text-emerald-800 hover:text-emerald-900 font-medium text-sm transition-colors"
          >
            Lanjut Belanja
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Cart
