export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export const CATEGORIES = ['Semua', 'Makanan', 'Minuman', 'Kerajinan', 'Fashion', 'Lainnya'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Kripik Tempe Renyah',
    description: 'Kripik tempe homemade dengan bumbu rempah pilihan, tanpa pengawet.',
    price: 15000,
    category: 'Makanan',
    image: 'https://plus.unsplash.com/premium_photo-1712820831413-66f5dbcf2e3d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    featured: true,
  },
  {
    id: '2',
    name: 'Kopi Arabika Gayo',
    description: 'Biji kopi pilihan dari dataran tinggi Gayo, diproses dengan teliti untuk rasa terbaik.',
    price: 85000,
    category: 'Minuman',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=600&h=400',
    featured: true,
  },
  {
    id: '3',
    name: 'Tas Anyaman Pandan',
    description: 'Tas tangan elegan hasil kerajinan tangan pengrajin lokal, ramah lingkungan.',
    price: 120000,
    category: 'Kerajinan',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600&h=400',
    featured: true,
  },
  {
    id: '4',
    name: 'Sambal Bawang Pedas',
    description: 'Sambal bawang khas nusantara dengan tingkat kepedasan yang pas.',
    price: 25000,
    category: 'Makanan',
    image: 'https://images.unsplash.com/photo-1722239312531-486bbfd50f18?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: '5',
    name: 'Batik Tulis Klasik',
    description: 'Kain batik tulis dengan motif tradisional yang memiliki nilai seni tinggi.',
    price: 350000,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1604973104381-870c92f10343?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: '6',
    name: 'Madu Hutan Murni',
    description: 'Madu asli dari hutan tropis, kaya akan nutrisi dan manfaat kesehatan.',
    price: 95000,
    category: 'Makanan',
    image: 'https://plus.unsplash.com/premium_photo-1661892981904-2b71e7e79e0b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
];
