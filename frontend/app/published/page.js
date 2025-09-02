"use client";
import { useEffect, useState } from "react";

export default function PublishedProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/products/")
      .then((res) => res.json())
      .then((data) => {
        // filter only published
        const published = data.filter((p) => p.status === "Published");
        setProducts(published);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>
          <p className="text-gray-600">Discover our latest published products</p>
        </div>
        <a
          href="/"
          className="text-blue-600 hover:underline text-sm font-medium"
        >
          ← Back to Admin
        </a>
      </div>

      {/* Published Products Section */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Published Products ({products.length})
        </h2>
        <p className="text-gray-500 mb-6">
          These products are currently live and visible to the public.
        </p>

        {products.length === 0 ? (
          <p className="text-gray-400 text-center">No products published yet 🚀</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.product_id}
                className="bg-white border rounded-xl shadow-sm p-6 hover:shadow-md transition-all"
              >
                {/* Title & Status */}
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.product_name}
                  </h3>
                  {product.status === "Published" && (
                    <span className="px-2 py-1 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                      Live
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mt-2 text-gray-600 text-sm">
                  {product.product_desc || "No description available"}
                </p>

                {/* Footer */}
                <div className="mt-4 flex justify-between text-xs text-gray-500">
                  <p>
                    Published{" "}
                    {new Date(product.created_at).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p>ID: {product.product_id}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-gray-500 text-sm">
        <p>Products Management System - Live View</p>
        <p>Last updated: {new Date().toLocaleDateString()}</p>
      </div>
    </div>
  );
}
