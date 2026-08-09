import { Link } from 'react-router-dom'

function OrderSuccess() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="w-20 h-20 mx-auto bg-stone-100 rounded-full flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-zinc-900 mb-2">Pesanan Berhasil!</h1>
      <p className="text-zinc-600 mb-8 max-w-md mx-auto">
        Terima kasih, pesananmu akan segera kami proses. Tim kami akan menghubungimu untuk konfirmasi.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/products"
          className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold transition-all"
        >
          Belanja Lagi
        </Link>
        <Link
          to="/"
          className="border border-zinc-200 hover:bg-stone-50 text-zinc-700 px-8 py-3 rounded-xl font-semibold transition-all"
        >
          Kembali ke Home
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccess
