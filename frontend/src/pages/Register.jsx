import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setErrors({})
    setLoading(true)
    try {
      await register(form.name, form.email, form.password, form.password_confirmation)
      navigate('/')
    } catch (err) {
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      } else {
        setError(err.response?.data?.message || 'Registrasi gagal')
      }
    } finally {
      setLoading(false)
    }
  }

  function getFieldError(field) {
    return errors[field]?.[0]
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-zinc-900">Daftar</h1>
          <p className="text-zinc-600 mt-2">Buat akun baru</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-zinc-200 p-8 shadow-sm">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nama</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Masukkan nama lengkap"
                className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-all ${
                  getFieldError('name')
                    ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : 'border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20'
                }`}
                required
              />
              {getFieldError('name') && (
                <p className="mt-1 text-xs text-red-500">{getFieldError('name')}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="Masukkan email"
                className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-all ${
                  getFieldError('email')
                    ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : 'border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20'
                }`}
                required
              />
              {getFieldError('email') && (
                <p className="mt-1 text-xs text-red-500">{getFieldError('email')}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="Minimal 6 karakter"
                className={`w-full px-4 py-2.5 rounded-lg border outline-none transition-all ${
                  getFieldError('password')
                    ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : 'border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20'
                }`}
                required
              />
              {getFieldError('password') && (
                <p className="mt-1 text-xs text-red-500">{getFieldError('password')}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">Konfirmasi Password</label>
              <input
                type="password"
                value={form.password_confirmation}
                onChange={(e) => setForm((p) => ({ ...p, password_confirmation: e.target.value }))}
                placeholder="Ulangi password"
                className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20 outline-none transition-all"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-emerald-800 hover:bg-emerald-900 disabled:bg-zinc-300 text-white py-3 rounded-xl font-semibold transition-all duration-300"
          >
            {loading ? 'Memproses...' : 'Daftar'}
          </button>

          <p className="mt-4 text-center text-sm text-zinc-600">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-emerald-800 hover:text-emerald-900 font-medium transition-colors">
              Masuk
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register
