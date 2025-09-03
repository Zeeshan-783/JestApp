// src/pages/Home.tsx
import React, { useEffect, useState } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center text-lg">Loading products...</p>;

  // 🔍 filter + search logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      filterCategory === "all" || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // 📌 categories mapping
  const categories = [
    { key: "all", label: "All" },
    { key: "men's clothing", label: "Mens" },
    { key: "women's clothing", label: "Womens" },
    { key: "jewelery", label: "Kids" }, // fake API me kids nahi h, demo ke liye
    { key: "electronics", label: "Electronics" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🛍️ Welcome to My Store Dashboard
      </h1>

      {/* 🔎 Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 p-2 border rounded-xl"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="p-2 border rounded-xl"
        >
          {categories.map((cat) => (
            <option key={cat.key} value={cat.key}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* 🔥 Products Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-lg rounded-2xl p-4 flex flex-col hover:shadow-2xl transition"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain mb-4"
              />
              <h2 className="text-lg font-semibold line-clamp-2">
                {product.title}
              </h2>
              <p className="text-gray-600 text-sm mt-1 capitalize">
                {product.category}
              </p>
              <p className="text-blue-600 font-bold mt-2">${product.price}</p>
              <button className="mt-4 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600 col-span-full">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
