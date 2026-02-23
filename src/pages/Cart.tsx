import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="bg-zinc-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag className="w-12 h-12 text-zinc-300" />
        </div>
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Keranjang Kosong</h2>
        <p className="text-zinc-500 mb-10 max-w-md mx-auto">Sepertinya Anda belum menambahkan produk apapun ke keranjang belanja.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all"
        >
          Mulai Belanja Sekarang
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-zinc-900 mb-10">Keranjang Belanja</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <motion.div
              layout
              key={item.id}
              className="flex items-center gap-6 p-6 bg-white rounded-3xl border border-zinc-100 hover:shadow-lg hover:shadow-zinc-900/5 transition-all"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-zinc-50">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-zinc-900 text-lg">{item.name}</h3>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-emerald-600 font-bold mb-4">{formatPrice(item.price)}</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:bg-zinc-50 text-zinc-600"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-bold text-zinc-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:bg-zinc-50 text-zinc-600"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-zinc-400">Total: {formatPrice(item.price * item.quantity)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-50 rounded-[2rem] p-8 sticky top-24 border border-zinc-100">
            <h3 className="text-xl font-bold text-zinc-900 mb-6">Ringkasan Belanja</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-zinc-600">
                <span>Total Item</span>
                <span className="font-bold">{totalItems}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-bold">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Biaya Layanan</span>
                <span className="font-bold">Rp 0</span>
              </div>
              <div className="pt-4 border-t border-zinc-200 flex justify-between items-end">
                <span className="text-zinc-900 font-bold">Total Harga</span>
                <span className="text-2xl font-bold text-emerald-600">{formatPrice(totalPrice)}</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
            >
              Lanjut ke Checkout
              <ArrowRight className="w-5 h-5" />
            </button>
            <Link to="/products" className="block text-center mt-6 text-sm text-zinc-500 hover:text-emerald-600 font-medium">
              Lanjut Belanja
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
