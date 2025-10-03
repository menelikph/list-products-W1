
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return(
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-10">PRODUCT LIST</h1>
      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No products available.</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} product = {product} />
          ))}
        </div>
      )}
    </main>
  );
}
