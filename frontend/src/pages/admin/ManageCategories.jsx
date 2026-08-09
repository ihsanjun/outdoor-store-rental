import { useEffect, useState } from 'react'
import api from '../../services/api'

function ManageCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')

  useEffect(() => {
    api.get('/categories')
      .then((res) => setCategories(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  function openCreate() {
    setEditing(null)
    setName('')
    setShowModal(true)
  }

  function openEdit(cat) {
    setEditing(cat)
    setName(cat.name)
    setShowModal(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      if (editing) {
        await api.put(`/categories/${editing.id}`, { name })
      } else {
        await api.post('/categories', { name })
      }
      setShowModal(false)
      const res = await api.get('/categories')
      setCategories(res.data.data)
    } catch (err) {
      alert(err.response?.data?.message || 'Gagal menyimpan kategori')
    }
  }

  async function handleDelete(id) {
    if (!confirm('Yakin ingin menghapus kategori ini?')) return
    try {
      await api.delete(`/categories/${id}`)
      setCategories((prev) => prev.filter((c) => c.id !== id))
    } catch (err) {
      alert('Gagal menghapus kategori')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Kelola Kategori</h1>
        <button
          onClick={openCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Kategori
        </button>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-zinc-200">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-zinc-600">Nama</th>
              <th className="text-left px-4 py-3 font-semibold text-zinc-600">Jumlah Produk</th>
              <th className="text-right px-4 py-3 font-semibold text-zinc-600">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {loading ? (
              <tr><td colSpan={3} className="text-center py-8 text-zinc-400">Memuat...</td></tr>
            ) : categories.length === 0 ? (
              <tr><td colSpan={3} className="text-center py-8 text-zinc-400">Belum ada kategori</td></tr>
            ) : categories.map((cat) => (
              <tr key={cat.id} className="hover:bg-zinc-50 transition-colors">
                <td className="px-4 py-3 font-medium text-zinc-900">{cat.name}</td>
                <td className="px-4 py-3 text-zinc-600">{cat.products_count}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => openEdit(cat)} className="text-emerald-600 hover:text-emerald-700 font-medium mr-3 transition-colors">Edit</button>
                  <button onClick={() => handleDelete(cat.id)} className="text-red-500 hover:text-red-700 font-medium transition-colors">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl w-full max-w-md p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-zinc-900 mb-4">{editing ? 'Edit Kategori' : 'Tambah Kategori'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Nama Kategori</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
                  {editing ? 'Simpan' : 'Tambah'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="border border-zinc-200 hover:bg-zinc-50 text-zinc-700 px-6 py-2.5 rounded-lg font-medium transition-colors">
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageCategories
