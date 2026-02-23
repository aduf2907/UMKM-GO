import React, { useState } from 'react';
import { useProducts } from '../ProductContext';
import { useAuth } from '../AuthContext';
import { CATEGORIES } from '../data';
import { Plus, Trash2, Package, Image as ImageIcon, Tag, DollarSign, FileText, CheckCircle2, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Admin = () => {
  const { products, addProduct, deleteProduct } = useProducts();
  const { logout } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Makanan',
    image: '',
    featured: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: formData.name,
      description: formData.description,
      price: Number(formData.price),
      category: formData.category,
      image: formData.image || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=600&h=400',
      featured: formData.featured,
    });
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'Makanan',
      image: '',
      featured: false,
    });
    setIsAdding(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-bold text-zinc-900">Panel Admin</h1>
          <p className="text-zinc-500 mt-2">Kelola katalog produk UMKMGo Anda di sini.</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20"
          >
            {isAdding ? 'Batal' : <><Plus className="w-5 h-5" /> Tambah Produk</>}
          </button>
          <button
            onClick={logout}
            className="p-3 bg-zinc-100 text-zinc-600 rounded-2xl hover:bg-red-50 hover:text-red-600 transition-all"
            title="Log Out"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-12"
          >
            <div className="bg-zinc-50 rounded-[2.5rem] p-8 border border-zinc-100">
              <h2 className="text-2xl font-bold text-zinc-900 mb-8 flex items-center gap-3">
                <Package className="w-6 h-6 text-emerald-600" />
                Tambah Produk Baru
              </h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                      <Tag className="w-4 h-4" /> Nama Produk
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      placeholder="Contoh: Kripik Singkong Pedas"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" /> Harga (IDR)
                    </label>
                    <input
                      required
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      placeholder="Contoh: 15000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                      <Package className="w-4 h-4" /> Kategori
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    >
                      {CATEGORIES.filter(c => c !== 'Semua').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                      <ImageIcon className="w-4 h-4" /> URL Gambar (Unsplash)
                    </label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4" /> Deskripsi
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-5 py-4 bg-white border border-zinc-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      placeholder="Jelaskan keunggulan produk Anda..."
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="w-5 h-5 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label htmlFor="featured" className="text-sm font-bold text-zinc-700">Tampilkan sebagai Produk Unggulan</label>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-5 bg-zinc-900 text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6" />
                    Simpan Produk ke Katalog
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product List Table */}
      <div className="bg-white rounded-[2.5rem] border border-zinc-100 overflow-hidden shadow-xl shadow-zinc-900/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 border-b border-zinc-100">
                <th className="px-8 py-5 text-sm font-bold text-zinc-500 uppercase tracking-wider">Produk</th>
                <th className="px-8 py-5 text-sm font-bold text-zinc-500 uppercase tracking-wider">Kategori</th>
                <th className="px-8 py-5 text-sm font-bold text-zinc-500 uppercase tracking-wider">Harga</th>
                <th className="px-8 py-5 text-sm font-bold text-zinc-500 uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-100 flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <div className="font-bold text-zinc-900">{product.name}</div>
                        {product.featured && (
                          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Unggulan</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold uppercase tracking-wider">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="font-bold text-emerald-600">{formatPrice(product.price)}</span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                      title="Hapus Produk"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
