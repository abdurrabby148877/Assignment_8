import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="pb-20">
      <Hero />
      
      <section className="px-10 mt-10">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#FF9D43]">Trending Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product cards will be mapped here */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-orange-100">
             <div className="h-60 bg-gray-100 rounded-2xl mb-4"></div>
             <h3 className="font-bold">UV Protection Sunglasses</h3>
             <p className="text-[#FF9D43] font-bold mt-2">$15</p>
             <button className="w-full mt-4 bg-[#FF9D43] text-white py-2 rounded-full">View Details</button>
          </div>
        </div>
      </section>

      <section className="mx-10 mt-20 p-10 bg-orange-200 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-5">
         <div className="bg-white p-6 rounded-2xl">
            <h4 className="font-bold text-blue-200 mb-2">Hydration</h4>
            <p className="text-sm text-gray-500">Drink plenty of water throughout the day to stay fresh.</p>
         </div>
         <div className="bg-white p-6 rounded-2xl">
            <h4 className="font-bold text-blue-200 mb-2">Skin Care</h4>
            <p className="text-sm text-gray-500">Use sunscreen (SPF 30+) daily and reapply every few hours.</p>
         </div>
         <div className="bg-white p-6 rounded-2xl">
            <h4 className="font-bold text-blue-200 mb-2">Clothing</h4>
            <p className="text-sm text-gray-500">Wear light, breathable cotton clothes to stay cool.</p>
         </div>
      </section>
    </div>
  );
}