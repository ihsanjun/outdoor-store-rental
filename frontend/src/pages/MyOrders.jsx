import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'

const statusColors = {
  pending: 'bg-stone-100 text-zinc-600',
  diproses: 'bg-stone-200 text-zinc-700',
  selesai: 'bg-stone-100 text-zinc-700',
  dibatalkan: 'bg-red-100 text-red-700',
}

function MyOrders() {
  const { user, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }
    api.get('/orders', { params: { user_id: user.id, per_page: 50 } })
      .then((res) => setOrders(res.data.data.items))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [isAuthenticated, user])

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">Silakan login</h1>
        <p className="text-zinc-600 mb-6">Anda harus login untuk melihat pesanan</p>
        <Link to="/login" className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold inline-block transition-all">
          Login
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-zinc-900 mb-8">Pesanan Saya</h1>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-stone-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto text-zinc-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-lg font-medium text-zinc-600">Belum ada pesanan</p>
          <Link to="/products" className="mt-4 inline-block text-emerald-800 hover:text-emerald-900 font-medium transition-colors">
            Mulai Belanja
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
              <div className="p-4 sm:p-6">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-zinc-900">#{order.id}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-stone-100 text-zinc-600'}`}>
                      {order.status}
                    </span>
                  </div>
                  <span className="text-sm text-zinc-600">
                    {new Date(order.created_at).toLocaleDateString('id-ID', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </span>
                </div>

                <div className="space-y-2">
                  {order.items?.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <span className="text-zinc-600">{item.product?.name} x{item.quantity}</span>
                      <span className="text-zinc-900 font-medium">
                        Rp{Number(item.subtotal).toLocaleString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-100 mt-4 pt-4 flex items-center justify-between">
                  <div className="text-sm text-zinc-600 capitalize">
                    {order.payment_method === 'cod' ? 'COD' : 'Transfer'}
                  </div>
                  <div className="text-lg font-bold text-emerald-800">
                    Rp{Number(order.total).toLocaleString('id-ID')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyOrders
