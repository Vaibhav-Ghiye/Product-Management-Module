"use client";
import { useEffect, useState } from "react";
import { PlusCircle, Globe, Edit, Trash2 } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    product_name: "",
    product_desc: "",
    status: "Draft",
    created_by: "admin",
  });
  const [editId, setEditId] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.product_name || !form.product_desc) return;

    try {
      const url = editId
        ? `http://localhost:5000/api/products/${editId}`
        : "http://localhost:5000/api/products";
      const method = editId ? "PUT" : "POST";

      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      setForm({ product_name: "", product_desc: "", status: "Draft", created_by: "admin" });
      setEditId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ updated_by: "admin" }),
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (product) => {
    setForm({
      product_name: product.product_name,
      product_desc: product.product_desc,
      status: product.status,
      created_by: product.created_by || "admin",
    });
    setEditId(product.product_id);
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to form
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      {/* Header Section */}
      <div className="relative bg-white shadow-md rounded-2xl p-8 mb-12 mx-auto max-w-6xl border border-gray-200">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Left: Heading */}
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Product Management
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Manage your product catalog with ease and style ✨
            </p>
          </div>

          {/* Right: Modern Button */}
          <div>
            <Link
              href="/published"
              className="group flex items-center gap-3 px-6 py-3 bg-gradient-to-r 
               from-blue-500 to-indigo-600 text-white font-semibold 
               rounded-xl shadow-lg hover:shadow-xl hover:scale-105 
               transform transition-all"
            >
              <Globe size={20} className="group-hover:rotate-12 transition-transform" />
              <span>View Live Site</span>
            </Link>
          </div>

        </div>
      </div>


      {/* Product Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md border border-gray-200"
      >
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          {editId ? "Edit Product" : "Add New Product"}
        </h2>

        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-600">Product Name</label>
          <input
            type="text"
            name="product_name"
            value={form.product_name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-medium text-gray-600">Description</label>
          <textarea
            name="product_desc"
            value={form.product_desc}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
            placeholder="Enter product description"
            rows={4}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium text-gray-600">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
            <option value="Archived">Archived</option>
          </select>
        </div>

        <div className="flex items-center space-x-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
          >
            {editId ? "Update Product" : "Add Product"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({ product_name: "", product_desc: "", status: "Draft", created_by: "admin" });
              }}
              className="bg-gray-400 hover:bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Products List */}
      <h2 className="text-2xl font-semibold mt-12 mb-6 text-gray-700 text-center">All Products</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : products.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {products.map((p) => (
            <div
              key={p.product_id}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col justify-between transition hover:shadow-lg hover:scale-105"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{p.product_name}</h3>
                <p className="text-gray-600 mb-2">{p.product_desc}</p>
                <span
                  className={`inline-block text-sm px-3 py-1 rounded-full ${p.status === "Published"
                    ? "bg-green-100 text-green-800"
                    : p.status === "Draft"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                    }`}
                >
                  {p.status}
                </span>
              </div>

              <div className="flex justify-end space-x-3 mt-4">
                <button
                  onClick={() => handleEdit(p)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-semibold transition transform hover:scale-105"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.product_id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition transform hover:scale-105"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No products available</p>
      )}
    </div>
  );
}
