import productsData from "@/data/products.json";
import ProductCard from "@/components/ProductCard";

export default function AllProductsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-900 mb-4">All Summer Essentials</h1>
          <p className="text-gray-600 text-lg">Explore our full range of high-quality products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {productsData.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}