import { useEffect, useState } from 'react'
import api from '../../services/api'

const statusColors = {
  pending: 'bg-amber-100 text-amber-700',
  diproses: 'bg-sky-100 text-sky-700',
  selesai: 'bg-emerald-100 text-emerald-700',
  dibatalkan: 'bg-red-100 text-red-700',
}

function ManageOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState(null)

  function fetchOrders() {
    api.get('/orders', { params: { per_page: 50 } })
      .then((res) => setOrders(res.data.data.items))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchOrders() }, [])

  async function handleStatus(orderId, status) {
    try {
      await api.patch(`/orders/${orderId}/status`, { status })
      fetchOrders()
    } catch (err) {
      alert('Gagal mengupdate status')
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-zinc-900 mb-8">Kelola Pesanan</h1>

      <div className="space-y-4">
        {loading ? (
          <p className="text-center py-8 text-zinc-400">Memuat...</p>
        ) : orders.length === 0 ? (
          <p className="text-center py-8 text-zinc-400">Belum ada pesanan</p>
        ) : orders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              className="w-full flex items-center justify-between p-5 hover:bg-zinc-50 transition-colors text-left"
            >
              <div className="flex items-center gap-4 flex-wrap">
                <span className="font-semibold text-zinc-900">#{order.id}</span>
                <span className="text-sm text-zinc-500">{order.customer_name}</span>
                <span className="text-sm text-zinc-500">{order.created_at?.split('T')[0]}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-zinc-100 text-zinc-600'}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-zinc-900">Rp{Number(order.total).toLocaleString('id-ID')}</span>
                <svg className={`w-5 h-5 text-zinc-400 transition-transform ${expanded === order.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {expanded === order.id && (
              <div className="border-t border-zinc-100 p-5 space-y-5">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-zinc-500">Nama</p>
                      <p className="font-medium text-zinc-900">{order.customer_name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500">Telepon</p>
                      <p className="font-medium text-zinc-900">{order.customer_phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500">Alamat</p>
                      <p className="font-medium text-zinc-900">{order.customer_address}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 mb-1">Pembayaran</p>
                    <p className="font-medium text-zinc-900 uppercase">{order.payment_method}</p>
                  </div>
                </div>

                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-200">
                      <th className="text-left pb-3 font-semibold text-zinc-600">Produk</th>
                      <th className="text-center pb-3 font-semibold text-zinc-600">Qty</th>
                      <th className="text-right pb-3 font-semibold text-zinc-600">Harga</th>
                      <th className="text-right pb-3 font-semibold text-zinc-600">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items?.map((item) => (
                      <tr key={item.id} className="border-b border-zinc-100">
                        <td className="py-3 text-zinc-900">{item.product?.name}</td>
                        <td className="py-3 text-center text-zinc-600">{item.quantity}</td>
                        <td className="py-3 text-right text-zinc-600">Rp{Number(item.price).toLocaleString('id-ID')}</td>
                        <td className="py-3 text-right font-medium text-zinc-900">Rp{Number(item.subtotal).toLocaleString('id-ID')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                  <div className="flex gap-2 flex-wrap">
                    {['pending', 'diproses', 'selesai', 'dibatalkan'].map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatus(order.id, status)}
                        disabled={order.status === status}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                          order.status === status
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">Total Pembayaran</p>
                    <p className="text-3xl font-bold text-zinc-900">Rp{Number(order.total).toLocaleString('id-ID')}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageOrders
