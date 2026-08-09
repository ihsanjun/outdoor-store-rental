import { Link, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { useCart } from '../../contexts/CartContext'
import { useAuth } from '../../contexts/AuthContext'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)
  const { totalItems } = useCart()
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleLogout() {
    setShowDropdown(false)
    await logout()
    navigate('/')
  }

  return (
    <nav className="bg-white shadow-sm border-b border-zinc-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-emerald-800">Arutala Adventure</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated && isAdmin ? (
              <>
                <Link to="/admin/dashboard" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Dashboard</Link>
                <Link to="/admin/products" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Produk</Link>
                <Link to="/admin/categories" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Kategori</Link>
                <Link to="/admin/orders" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Pesanan</Link>
              </>
            ) : (
              <>
                <Link to="/" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Home</Link>
                <Link to="/products" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Produk</Link>
                {!isAuthenticated && (
                  <>
                    <a href="#footer" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Tentang</a>
                    <a href="#footer" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Kontak</a>
                  </>
                )}
                {isAuthenticated && !isAdmin && (
                  <Link to="/orders" className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium">Pesanan</Link>
                )}
              </>
            )}

            <Link to="/cart" className="relative p-2 text-zinc-600 hover:text-emerald-800 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-emerald-800 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-1.5 text-zinc-600 hover:text-emerald-800 transition-colors font-medium py-2"
                >
                  <span className="w-7 h-7 rounded-full bg-emerald-800/10 flex items-center justify-center text-xs font-bold text-emerald-800">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden lg:inline">{user?.name}</span>
                  <svg className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl border border-zinc-200 shadow-lg py-2">
                    {!isAdmin && (
                      <Link
                        to="/profile"
                        onClick={() => setShowDropdown(false)}
                        className="block px-4 py-2 text-sm text-zinc-700 hover:bg-stone-50 transition-colors"
                      >
                        Profil
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-zinc-600 hover:text-emerald-800 transition-colors font-medium px-3 py-2"
                >
                  Masuk
                </Link>
                <Link
                  to="/register"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                >
                  Daftar
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {isAuthenticated && isAdmin ? (
              <>
                <Link to="/admin/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Dashboard</Link>
                <Link to="/admin/products" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Produk</Link>
                <Link to="/admin/categories" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Kategori</Link>
                <Link to="/admin/orders" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Pesanan</Link>
                <button onClick={() => { setIsOpen(false); handleLogout(); }} className="block w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors font-medium">Logout</button>
              </>
            ) : (
              <>
                <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Home</Link>
                <Link to="/products" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Produk</Link>
                {isAuthenticated && !isAdmin && (
                  <Link to="/orders" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Pesanan</Link>
                )}
                <Link to="/cart" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">
                  Keranjang {totalItems > 0 && `(${totalItems})`}
                </Link>
                {!isAuthenticated && (
                  <>
                    <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Masuk</Link>
                    <Link to="/register" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg bg-emerald-800 text-white hover:bg-emerald-900 transition-colors font-medium">Daftar</Link>
                  </>
                )}
                {isAuthenticated && (
                  <>
                    {!isAdmin && (
                      <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-zinc-700 hover:bg-stone-100 transition-colors font-medium">Profil</Link>
                    )}
                    <button onClick={() => { setIsOpen(false); handleLogout(); }} className="block w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors font-medium">Logout</button>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
