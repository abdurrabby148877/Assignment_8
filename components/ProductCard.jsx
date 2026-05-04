import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="group bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition duration-500">
      <div className="relative h-64 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-orange-600 shadow-sm">${product.price}</div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2">{product.description}</p>
        <Link href={`/products/${product.id}`} className="btn btn-outline btn-primary w-full rounded-2xl border-2 font-bold hover:bg-orange-500 hover:border-orange-500 hover:text-white transition">View Details</Link>
      </div>
    </div>
  );
}