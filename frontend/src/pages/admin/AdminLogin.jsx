import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'

function AdminLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.post('/login', form)
      localStorage.setItem('token', res.data.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.data.user))
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-zinc-900">Arutala Adventure</h1>
          <p className="text-zinc-600 mt-2">Masuk ke dashboard admin</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-zinc-200 p-8 shadow-sm">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="admin@outdoorstore.com"
                className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="password"
                className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
              />
            </div>
          </div>
          {error && <p className="mt-4 text-sm text-red-500 bg-red-50 p-3 rounded-lg">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-emerald-800 hover:bg-emerald-900 disabled:bg-zinc-300 text-white py-3 rounded-xl font-semibold transition-all"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
