import { useEffect, useState } from "react";
import { api } from "../app/api";
import ConfirmModal from "../components/ConfirmModal";

export default function Products() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = () => api.get("/products").then((r) => setItems(r.data));

  useEffect(() => {
    load();
  }, []);

  const edit = (p) =>
    setForm(
      p || {
        title: "",
        slug: "",
        category: "cosmetics",
        price: 0,
        stock: 0,
        images: [],
        shortDesc: "",
        longDesc: "",
        tags: [],
        rating: 5,
      }
    );

  const save = async () => {
    if (form._id) await api.put(`/products/${form._id}`, form);
    else await api.post("/products", form);
    setForm(null);
    load();
  };

  const confirmDelete = async () => {
    await api.delete(`/products/${deleteTarget._id}`);
    setDeleteTarget(null);
    load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Products Management</h2>
        <button
          className="px-6 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-green-500 text-white font-medium hover:shadow-lg transition"
          onClick={() => edit(null)}
        >
          + New Product
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p) => (
          <div key={p._id} className="rounded-2xl border p-4 bg-white shadow-sm hover:shadow-md transition space-y-3">
            {/* Image */}
            {p.images?.[0] && (
              <img
                src={p.images[0]}
                alt={p.title}
                className="w-full h-40 object-cover rounded-xl"
              />
            )}

            {/* Info */}
            <div>
              <h3 className="font-semibold text-gray-900">{p.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2 mt-1">{p.shortDesc}</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span
                className={`px-3 py-1 rounded-full ${
                  p.category === "cosmetics"
                    ? "bg-pink-100 text-pink-700"
                    : "bg-green-100 text-green-700"
                } font-medium`}
              >
                {p.category}
              </span>
              <span className="font-bold text-lg">${p.price}</span>
            </div>

            <div className="text-sm text-gray-600">
              Stock: <span className="font-medium">{p.stock}</span>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t">
              <button
                className="flex-1 px-3 py-2 rounded-xl border hover:bg-gray-100 transition"
                onClick={() => edit(p)}
              >
                Edit
              </button>
              <button
                className="flex-1 px-3 py-2 rounded-xl border border-red-300 text-red-600 hover:bg-red-50 transition"
                onClick={() => setDeleteTarget(p)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Product Form Modal */}
      {form && (
        <div className="fixed inset-0 bg-black/30 grid place-items-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold text-gray-900">
              {form._id ? "Edit Product" : "New Product"}
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  placeholder="Product Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  placeholder="product-slug"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="cosmetics">Cosmetics</option>
                  <option value="food">Food</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                <input
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                <input
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  type="number"
                  placeholder="0"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Images (comma-separated URLs)
                </label>
                <input
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  placeholder="https://example.com/image1.jpg, ..."
                  value={form.images.join(", ")}
                  onChange={(e) =>
                    setForm({ ...form, images: e.target.value.split(",").map((s) => s.trim()) })
                  }
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
                <textarea
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  rows={2}
                  placeholder="Brief product description"
                  value={form.shortDesc}
                  onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
                <textarea
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  rows={3}
                  placeholder="Detailed product description"
                  value={form.longDesc}
                  onChange={(e) => setForm({ ...form, longDesc: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags (comma-separated)
                </label>
                <input
                  className="border rounded-xl w-full px-4 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
                  placeholder="tag1, tag2, tag3"
                  value={form.tags.join(", ")}
                  onChange={(e) =>
                    setForm({ ...form, tags: e.target.value.split(",").map((s) => s.trim()) })
                  }
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-4 border-t">
              <button
                className="px-6 py-2 rounded-xl border hover:bg-gray-100 transition"
                onClick={() => setForm(null)}
              >
                Cancel
              </button>
              <button
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-green-500 text-white hover:shadow-lg transition"
                onClick={save}
              >
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Product"
          message={`Are you sure you want to delete "${deleteTarget.title}"? This action cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
