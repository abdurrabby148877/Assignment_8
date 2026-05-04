import productsData from "@/data/products.json";
import { notFound } from "next/navigation";

export default async function ProductDetails({ params }) {
  const { id } = await params;
  const product = productsData.find((p) => p.id === id);

  if (!product) return notFound();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-square w-full overflow-hidden rounded-[40px] shadow-xl">
              <img 
                src={product.image} 
                className="h-full w-full object-cover" 
                alt={product.name} 
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2 space-y-6">
            <div>
              <span className="inline-block px-4 py-1 rounded-full border border-orange-500 text-orange-500 font-bold text-sm mb-4">
                {product.brand}
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                {product.name}
              </h1>
            </div>

            <div className="flex items-center gap-4 text-lg border-b pb-6">
              <span className="text-yellow-500 font-bold">⭐ {product.rating}</span>
              <span className="text-gray-300">|</span>
              <span className="text-green-600 font-bold">In Stock: {product.stock}</span>
            </div>

            <div className="py-4">
              <p className="text-5xl font-black text-orange-600">${product.price}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">Description</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="pt-8">
              <button className="btn btn-primary w-full h-16 rounded-2xl bg-orange-500 hover:bg-orange-600 border-none text-white font-bold text-xl shadow-lg shadow-orange-100 transition-all">
                Order Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}