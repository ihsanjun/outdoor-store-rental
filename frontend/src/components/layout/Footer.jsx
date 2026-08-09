function Footer() {
  return (
    <footer className="bg-emerald-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Arutala Adventure</h3>
            <p className="text-emerald-200 text-sm leading-relaxed">
              Toko dan rental perlengkapan gunung terpercaya. Siap menemani petualanganmu.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Menu</h3>
            <ul className="space-y-2 text-sm text-emerald-200">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/products" className="hover:text-white transition-colors">Produk</a></li>
              <li><a href="/products?type=sewa" className="hover:text-white transition-colors">Rental</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Kontak</h3>
            <ul className="space-y-2 text-sm text-emerald-200">
              <li>Email: Arutalaadventure@gmail.com</li>
              <li>Telp: 0853-3379-6838</li>
              <li>Jl. Sikur, Kotaraja</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-emerald-700 mt-8 pt-8 text-center text-sm text-emerald-300">
          &copy; 2026 ArutalaAdventure. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
