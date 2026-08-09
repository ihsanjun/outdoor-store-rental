import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      if (user.role === 'admin') {
        navigate('/admin/dashboard')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Email atau password salah')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">Masuk</h1>
          <p className="text-zinc-600 mt-2">Selamat datang kembali</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-zinc-200 p-8 shadow-sm">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="Masukkan email"
                className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="Masukkan password"
                className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
                required
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => setForm((p) => ({ ...p, remember: e.target.checked }))}
                className="accent-primary rounded"
              />
              <span className="text-sm text-zinc-600">Remember Me</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-emerald-800 hover:bg-emerald-900 disabled:bg-zinc-300 text-white py-3 rounded-xl font-semibold transition-all duration-300"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>

          <p className="mt-4 text-center text-sm text-zinc-600">
            Belum punya akun?{' '}
            <Link to="/register" className="text-emerald-800 hover:text-emerald-900 font-medium transition-colors">
              Daftar
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
