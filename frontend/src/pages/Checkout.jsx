import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import api from '../services/api'

function Checkout() {
  const { items, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_address: '',
    payment_method: 'cod',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">Tidak ada pesanan</h1>
        <p className="text-zinc-600 mb-6">Keranjangmu kosong, tambahkan produk terlebih dahulu</p>
        <Link to="/products" className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold inline-block transition-all">
          Lihat Produk
        </Link>
      </div>
    )
  }

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.customer_name || !form.customer_phone || !form.customer_address) {
      setError('Harap isi semua data')
      return
    }
    setSubmitting(true)
    try {
      await api.post('/orders', {
        ...form,
        items: items.map((i) => ({
          product_id: i.product_id,
          quantity: i.quantity,
        })),
      })
      clearCart()
      navigate('/order-success')
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal membuat pesanan')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-zinc-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <h2 className="font-semibold text-zinc-900 mb-4">Data Pemesan</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nama Lengkap</label>
                <input
                  type="text"
                  name="customer_name"
                  value={form.customer_name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nomor HP</label>
                <input
                  type="text"
                  name="customer_phone"
                  value={form.customer_phone}
                  onChange={handleChange}
                  placeholder="08xxxxxxxxxx"
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Alamat</label>
                <textarea
                  name="customer_address"
                  value={form.customer_address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Masukkan alamat lengkap"
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-zinc-200 p-6">
            <h2 className="font-semibold text-zinc-900 mb-4">Metode Pembayaran</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-4 rounded-lg border border-zinc-200 has-checked:border-primary has-checked:bg-primary/5 cursor-pointer transition-all">
                <input
                  type="radio"
                  name="payment_method"
                  value="cod"
                  checked={form.payment_method === 'cod'}
                  onChange={handleChange}
                  className="accent-primary"
                />
                <div>
                  <p className="font-medium text-zinc-900">COD (Bayar di Tempat)</p>
                  <p className="text-sm text-zinc-600">Bayar saat mengambil pesanan</p>
                </div>
              </label>
              <label className="flex items-center gap-3 p-4 rounded-lg border border-zinc-200 has-checked:border-primary has-checked:bg-primary/5 cursor-pointer transition-all">
                <input
                  type="radio"
                  name="payment_method"
                  value="transfer"
                  checked={form.payment_method === 'transfer'}
                  onChange={handleChange}
                  className="accent-primary"
                />
                <div>
                  <p className="font-medium text-zinc-900">Transfer Bank</p>
                  <p className="text-sm text-zinc-600">Bayar via transfer ke rekening kami</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6 h-fit sticky top-24">
          <h2 className="font-semibold text-zinc-900 mb-4">Ringkasan Pesanan</h2>
          <div className="space-y-3 mb-4">
            {items.map((item) => (
              <div key={item.product_id} className="flex justify-between text-sm">
                <span className="text-zinc-600 truncate mr-2">
                  {item.name} x{item.quantity}
                </span>
                <span className="text-zinc-900 font-medium whitespace-nowrap">
                  Rp{(item.price * item.quantity).toLocaleString('id-ID')}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t border-zinc-200 pt-3 flex justify-between">
            <span className="font-semibold text-zinc-900">Total</span>
            <span className="font-bold text-emerald-800 text-lg">
              Rp{totalPrice.toLocaleString('id-ID')}
            </span>
          </div>

          {error && (
            <p className="mt-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full bg-emerald-800 hover:bg-emerald-900 disabled:bg-zinc-300 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>Memproses...</>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Pesan Sekarang
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Checkout
