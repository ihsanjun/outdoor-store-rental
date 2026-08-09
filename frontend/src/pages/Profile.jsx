import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function Profile() {
  const { user, isAdmin } = useAuth()

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 mb-2">Silakan login</h1>
        <p className="text-zinc-600 mb-6">Anda harus login untuk melihat halaman ini</p>
        <Link to="/login" className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3 rounded-xl font-semibold inline-block transition-all">
          Login
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <h1 className="text-3xl font-bold text-zinc-900 mb-8">Profil Saya</h1>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm">
        <div className="p-6 border-b border-zinc-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-800/10 flex items-center justify-center">
              <span className="text-2xl font-bold text-emerald-800">
                {user.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-zinc-900">{user.name}</h2>
              <p className="text-sm text-zinc-600">{user.email}</p>
            </div>
            <span className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
              isAdmin ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-zinc-600'
            }`}>
              {isAdmin ? 'Admin' : 'User'}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-zinc-600 uppercase tracking-wide font-medium">Nama</label>
              <p className="text-zinc-900 font-medium mt-1">{user.name}</p>
            </div>
            <div>
              <label className="block text-xs text-zinc-600 uppercase tracking-wide font-medium">Email</label>
              <p className="text-zinc-900 font-medium mt-1">{user.email}</p>
            </div>
            <div>
              <label className="block text-xs text-zinc-600 uppercase tracking-wide font-medium">Role</label>
              <p className="text-zinc-900 font-medium mt-1 capitalize">{user.role}</p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-100 flex flex-wrap gap-3">
          <Link
            to="/orders"
            className="bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-2.5 rounded-lg font-medium transition-all text-sm"
          >
            Pesanan Saya
          </Link>
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="border border-zinc-200 hover:bg-stone-50 text-zinc-700 px-6 py-2.5 rounded-lg font-medium transition-all text-sm"
            >
              Dashboard Admin
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
