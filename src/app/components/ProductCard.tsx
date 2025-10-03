import { Product } from "../interfaces/product";
import React from "react";

interface PropsCard {
  product: Product;
}

export default function ProductCard({ product }: PropsCard) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center transition transform hover:scale-110 hover:shadow-2xl">
      <img
        src={product.image}
        alt={product.name}
        className="w-32 h-32 object-cover rounded-md mb-4"
      />
      <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
      <p className="">{product.brand}</p>
      <p className="text-sm">Category: {product.category}</p>
      <p className="text-sm">SKU: {product.sku}</p>
      <p className="text-sm">Quantity: {product.amount}</p>
      <p className="text-sm font-semibold">${product.price.toFixed(2)}</p>

      <span
        className={`mt-2 px-3 py-1 text-xs rounded-full ${
          product.status === "active"
            ? "bg-green-200 text-green-700"
            : "bg-red-200 text-red-700"
        }`}
      >
        {product.status}
      </span>
    </div>
  );
}
