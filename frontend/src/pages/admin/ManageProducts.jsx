import { useEffect, useState } from 'react'
import api from '../../services/api'

function ManageProducts() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ category_id: '', name: '', description: '', price: '', stock: '', type: 'jual' })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [imageError, setImageError] = useState('')

  useEffect(() => {
    Promise.all([
      api.get('/products', { params: { per_page: 100 } }),
      api.get('/categories'),
    ]).then(([prodRes, catRes]) => {
      setProducts(prodRes.data.data.items)
      setCategories(catRes.data.data)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  function handleImageSelect(file) {
    if (!file) return
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowed.includes(file.type)) {
      setImageError('Format file harus JPG, PNG, atau WEBP')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setImageError('Ukuran file maksimal 2 MB')
      return
    }
    setImageError('')
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  function openCreate() {
    setEditing(null)
    setForm({ category_id: '', name: '', description: '', price: '', stock: '', type: 'jual' })
    setImageFile(null)
    setImagePreview(null)
    setImageError('')
    setShowModal(true)
  }

  function openEdit(product) {
    setEditing(product)
    setForm({
      category_id: product.category_id,
      name: product.name,
      description: product.description || '',
      price: product.price,
      stock: product.stock,
      type: product.type,
    })
    setImageFile(null)
    setImageError('')
    setImagePreview(product.image ? `/storage/${product.image}` : null)
    setShowModal(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData()
    formData.append('category_id', form.category_id)
    formData.append('name', form.name)
    if (form.description) formData.append('description', form.description)
    formData.append('price', form.price)
    formData.append('stock', form.stock)
    formData.append('type', form.type)
    if (imageFile) {
      formData.append('image', imageFile)
    }
    if (editing && !imageFile && !imagePreview && editing.image) {
      formData.append('remove_image', '1')
    }
    try {
      if (editing) {
        formData.append('_method', 'PUT')
        await api.post(`/products/${editing.id}`, formData)
      } else {
        await api.post('/products', formData)
      }
      setShowModal(false)
      const res = await api.get('/products', { params: { per_page: 100 } })
      setProducts(res.data.data.items)
    } catch (err) {
      const errors = err.response?.data?.errors
      const msg = err.response?.data?.message || 'Gagal menyimpan produk'
      if (errors) {
        alert(msg + '\n\n' + Object.values(errors).flat().join('\n'))
      } else {
        alert(msg)
      }
    }
  }

  async function handleDelete(id) {
    if (!confirm('Yakin ingin menghapus produk ini?')) return
    try {
      await api.delete(`/products/${id}`)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      alert('Gagal menghapus produk')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Kelola Produk</h1>
        <button
          onClick={openCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Tambah Produk
        </button>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 border-b border-zinc-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-zinc-600">Nama</th>
                <th className="text-left px-4 py-3 font-semibold text-zinc-600">Kategori</th>
                <th className="text-left px-4 py-3 font-semibold text-zinc-600">Harga</th>
                <th className="text-left px-4 py-3 font-semibold text-zinc-600">Stok</th>
                <th className="text-left px-4 py-3 font-semibold text-zinc-600">Tipe</th>
                <th className="text-right px-4 py-3 font-semibold text-zinc-600">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {loading ? (
                <tr><td colSpan={6} className="text-center py-8 text-zinc-400">Memuat...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-zinc-400">Belum ada produk</td></tr>
              ) : products.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-zinc-900">{p.name}</td>
                  <td className="px-4 py-3 text-zinc-600">{p.category?.name}</td>
                  <td className="px-4 py-3 text-zinc-900">Rp{p.price.toLocaleString('id-ID')}</td>
                  <td className="px-4 py-3 text-zinc-900">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.type === 'sewa' ? 'bg-sky-100 text-sky-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {p.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => openEdit(p)} className="text-emerald-600 hover:text-emerald-700 font-medium mr-3 transition-colors">Edit</button>
                    <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700 font-medium transition-colors">Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl w-full max-w-lg p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-bold text-zinc-900 mb-4">{editing ? 'Edit Produk' : 'Tambah Produk'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Kategori</label>
                <select
                  value={form.category_id}
                  onChange={(e) => setForm((p) => ({ ...p, category_id: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none"
                  required
                >
                  <option value="">Pilih kategori</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Nama Produk</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Deskripsi</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Foto Produk</label>
                <input
                  id="imageInput"
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={(e) => { handleImageSelect(e.target.files[0]); e.target.value = '' }}
                />
                {imagePreview ? (
                  <div className="flex items-center gap-4">
                    <div className="w-[120px] h-[120px] rounded-lg shadow-sm overflow-hidden flex-shrink-0 bg-stone-100">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-2">
                      <button type="button" onClick={() => document.getElementById('imageInput').click()} className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors block">
                        Ganti Foto
                      </button>
                      <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); setImageError('') }} className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors block">
                        Hapus Foto
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => document.getElementById('imageInput').click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); handleImageSelect(e.dataTransfer.files[0]) }}
                    className="h-28 border-2 border-dashed rounded-xl bg-stone-50 hover:border-emerald-500 transition-colors cursor-pointer flex flex-col items-center justify-center gap-0.5 py-3 px-4"
                  >
                    <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm font-medium text-zinc-600">Klik atau Seret &amp; Lepas</p>
                    <p className="text-xs text-zinc-400">PNG &bull; JPG &bull; WEBP &bull; Maks 2 MB</p>
                  </div>
                )}
                {imageError && (
                  <p className="text-sm text-red-500 mt-2">{imageError}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Harga</label>
                  <input
                    type="number"
                    value={form.price}
                    onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">Stok</label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1">Tipe</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg border border-zinc-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 outline-none"
                >
                  <option value="jual">Jual</option>
                  <option value="sewa">Sewa</option>
                </select>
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

export default ManageProducts
