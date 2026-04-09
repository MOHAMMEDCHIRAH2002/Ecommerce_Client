import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../app/api";
import ConfirmModal from "../components/ConfirmModal";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

/* ── Shared input style ──────────────────────────────── */
const fieldStyle = {
  width: "100%",
  backgroundColor: "var(--admin-surface-2)",
  border: "1px solid var(--admin-border)",
  padding: "0.6rem 0.875rem",
  fontFamily: "var(--font-body)",
  fontSize: "13px",
  color: "var(--admin-text)",
  outline: "none",
  transition: "border-color 0.25s",
};

const labelStyle = {
  fontFamily: "var(--font-label)",
  fontSize: "10px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: "var(--admin-text-muted)",
  display: "block",
  marginBottom: "6px",
};

function Field({ label, children }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

function AdminInput({ type = "text", value, onChange, placeholder, min, step }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      min={min}
      step={step}
      style={fieldStyle}
      onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
      onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
    />
  );
}

export default function Products() {
  const [items, setItems]             = useState([]);
  const [form, setForm]               = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [imageFiles, setImageFiles]   = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const load = () => api.get("/products").then((r) => setItems(r.data));

  useEffect(() => { load(); }, []);

  const edit = (p) => {
    setForm(p || {
      title: "", slug: "", category: "cosmetics",
      price: 0, stock: 0, images: [],
      shortDesc: "", longDesc: "", tags: [], rating: 5,
    });
    setImageFiles([]);
    setImagePreviews(p?.images || []);
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImageFiles((prev) => [...prev, ...files]);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreviews((prev) => [...prev, reader.result]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = async (index, imagePath) => {
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    if (typeof imagePath === "string" && imagePath.startsWith("/uploads/")) {
      if (form._id) {
        try { await api.delete(`/products/${form._id}/images`, { data: { images: [imagePath] } }); }
        catch (err) { console.error("Failed to delete image:", err); }
      }
      setForm((prev) => ({ ...prev, images: prev.images.filter((img) => img !== imagePath) }));
    } else {
      setImageFiles((prev) => prev.filter((_, i) => i !== index - (form?.images?.length || 0)));
    }
  };

  const save = async () => {
    try {
      const fd = new FormData();
      fd.append("title",    form.title);
      fd.append("slug",     form.slug);
      fd.append("category", form.category);
      fd.append("price",    form.price);
      fd.append("stock",    form.stock);
      fd.append("shortDesc",form.shortDesc);
      fd.append("longDesc", form.longDesc);
      fd.append("rating",   form.rating);
      fd.append("tags",     form.tags.join(","));
      if (form._id && form.images?.length > 0) fd.append("keepImages", form.images.join(","));
      imageFiles.forEach((f) => fd.append("images", f));

      if (form._id) {
        await api.put(`/products/${form._id}`, fd, { headers: { "Content-Type": "multipart/form-data" } });
      } else {
        await api.post("/products", fd, { headers: { "Content-Type": "multipart/form-data" } });
      }
      setForm(null); setImageFiles([]); setImagePreviews([]); load();
    } catch (err) {
      console.error("Failed to save product:", err);
      alert("Failed to save. Please try again.");
    }
  };

  const confirmDelete = async () => {
    await api.delete(`/products/${deleteTarget._id}`);
    setDeleteTarget(null); load();
  };

  return (
    <div className="p-8 space-y-7" style={{ backgroundColor: "var(--admin-bg)", minHeight: "100vh" }}>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-widest mb-1" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
            Management
          </p>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 500, color: "var(--admin-text)" }}>
            Products
          </h1>
        </div>
        <button
          className="btn-admin-gold flex items-center gap-2"
          onClick={() => edit(null)}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Product
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((p, i) => (
          <motion.div
            key={p._id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="overflow-hidden transition-all duration-300"
            style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--admin-border-hover)";
              e.currentTarget.style.boxShadow = "0 0 24px rgba(196,146,74,0.06)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--admin-border)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* Image */}
            {p.images?.[0] ? (
              <div className="overflow-hidden" style={{ aspectRatio: "16/9", backgroundColor: "var(--admin-surface-2)" }}>
                <img
                  src={p.images[0].startsWith("/uploads/") ? `${API_BASE_URL}${p.images[0]}` : p.images[0]}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
            ) : (
              <div
                className="flex items-center justify-center"
                style={{ aspectRatio: "16/9", backgroundColor: "var(--admin-surface-2)" }}
              >
                <span style={{ color: "var(--admin-text-dim)", fontSize: "2rem" }}>✦</span>
              </div>
            )}

            <div className="p-5">
              {/* Category badge */}
              <span
                className="inline-block text-[9px] tracking-widest px-2.5 py-1 mb-3"
                style={{
                  fontFamily: "var(--font-label)",
                  backgroundColor: p.category === "cosmetics" ? "rgba(139,58,82,0.2)" : "rgba(74,103,65,0.2)",
                  color: p.category === "cosmetics" ? "#e879a0" : "#86efac",
                  border: `1px solid ${p.category === "cosmetics" ? "rgba(139,58,82,0.3)" : "rgba(74,103,65,0.3)"}`,
                }}
              >
                {p.category}
              </span>

              <h3
                className="mb-1 line-clamp-1"
                style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", color: "var(--admin-text)", fontWeight: 500 }}
              >
                {p.title}
              </h3>
              <p
                className="text-xs line-clamp-2 mb-4"
                style={{ color: "var(--admin-text-muted)", fontFamily: "var(--font-body)", lineHeight: 1.6 }}
              >
                {p.shortDesc}
              </p>

              <div className="flex items-center justify-between mb-4">
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", color: "var(--admin-accent)", fontWeight: 600 }}>
                  ${p.price}
                </span>
                <span
                  className="text-xs"
                  style={{ fontFamily: "var(--font-body)", color: "var(--admin-text-muted)" }}
                >
                  Stock: <span style={{ color: p.stock > 0 ? "#86efac" : "#fca5a5" }}>{p.stock}</span>
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-4 border-t" style={{ borderColor: "var(--admin-border)" }}>
                <button
                  className="flex-1 py-2 text-[10px] tracking-widest border transition-all duration-200"
                  style={{ borderColor: "var(--admin-border)", color: "var(--admin-text-muted)", fontFamily: "var(--font-label)" }}
                  onClick={() => edit(p)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--admin-accent)";
                    e.currentTarget.style.color = "var(--admin-accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--admin-border)";
                    e.currentTarget.style.color = "var(--admin-text-muted)";
                  }}
                >
                  Edit
                </button>
                <button
                  className="flex-1 py-2 text-[10px] tracking-widest border transition-all duration-200"
                  style={{ borderColor: "rgba(139,58,30,0.3)", color: "#fca5a5", fontFamily: "var(--font-label)" }}
                  onClick={() => setDeleteTarget(p)}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(139,58,30,0.1)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── PRODUCT FORM MODAL ─────────────────────── */}
      <AnimatePresence>
        {form && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
              style={{ backgroundColor: "rgba(15,10,8,0.8)", backdropFilter: "blur(6px)" }}
              onClick={() => setForm(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border-hover)" }}
              >
                {/* Modal header */}
                <div
                  className="flex items-center justify-between px-7 py-5 border-b sticky top-0"
                  style={{ borderColor: "var(--admin-border)", backgroundColor: "var(--admin-surface)" }}
                >
                  <h3
                    style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", color: "var(--admin-text)", fontWeight: 500 }}
                  >
                    {form._id ? "Edit Product" : "New Product"}
                  </h3>
                  <button
                    onClick={() => setForm(null)}
                    className="w-7 h-7 flex items-center justify-center transition-colors"
                    style={{ color: "var(--admin-text-dim)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--admin-accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--admin-text-dim)")}
                  >
                    ✕
                  </button>
                </div>

                {/* Form body */}
                <div className="px-7 py-6 space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                      <Field label="Title">
                        <AdminInput
                          value={form.title}
                          onChange={(e) => setForm({ ...form, title: e.target.value })}
                          placeholder="Product title"
                        />
                      </Field>
                    </div>

                    <Field label="Slug">
                      <AdminInput
                        value={form.slug}
                        onChange={(e) => setForm({ ...form, slug: e.target.value })}
                        placeholder="product-slug"
                      />
                    </Field>

                    <Field label="Category">
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        style={fieldStyle}
                        onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
                      >
                        <option value="cosmetics">Cosmetics</option>
                        <option value="food">Food</option>
                      </select>
                    </Field>

                    <Field label="Price">
                      <AdminInput type="number" step="0.01" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="0.00" />
                    </Field>

                    <Field label="Stock">
                      <AdminInput type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} placeholder="0" />
                    </Field>

                    {/* Image Upload */}
                    <div className="md:col-span-2">
                      <Field label="Product Images">
                        {imagePreviews.length > 0 && (
                          <div className="grid grid-cols-4 gap-2 mb-3">
                            {imagePreviews.map((preview, index) => (
                              <div key={index} className="relative group">
                                <img
                                  src={preview.startsWith("/uploads/") ? `${API_BASE_URL}${preview}` : preview}
                                  alt={`Preview ${index + 1}`}
                                  className="w-full h-20 object-cover"
                                  style={{ border: "1px solid var(--admin-border)" }}
                                />
                                <button
                                  type="button"
                                  onClick={() => removeImage(index, preview)}
                                  className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                  style={{ backgroundColor: "rgba(139,58,30,0.9)", color: "white" }}
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                        <div
                          className="flex flex-col items-center justify-center py-8 cursor-pointer transition-all duration-200"
                          style={{ border: "1px dashed var(--admin-border)" }}
                          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--admin-accent)")}
                          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--admin-border)")}
                        >
                          <input
                            type="file" accept="image/*" multiple
                            onChange={handleImageChange}
                            className="hidden" id="admin-image-upload"
                          />
                          <label htmlFor="admin-image-upload" className="cursor-pointer flex flex-col items-center gap-2">
                            <svg className="w-8 h-8" style={{ color: "var(--admin-text-dim)" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <span className="text-xs" style={{ color: "var(--admin-text-muted)", fontFamily: "var(--font-body)" }}>
                              Click to upload — PNG, JPG, WEBP up to 5MB
                            </span>
                          </label>
                        </div>
                      </Field>
                    </div>

                    <div className="md:col-span-2">
                      <Field label="Short Description">
                        <textarea
                          rows={2}
                          value={form.shortDesc}
                          onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                          placeholder="Brief product description"
                          style={{ ...fieldStyle, resize: "vertical" }}
                          onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
                        />
                      </Field>
                    </div>

                    <div className="md:col-span-2">
                      <Field label="Long Description">
                        <textarea
                          rows={4}
                          value={form.longDesc}
                          onChange={(e) => setForm({ ...form, longDesc: e.target.value })}
                          placeholder="Detailed product description"
                          style={{ ...fieldStyle, resize: "vertical" }}
                          onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
                          onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
                        />
                      </Field>
                    </div>

                    <div className="md:col-span-2">
                      <Field label="Tags (comma-separated)">
                        <AdminInput
                          value={form.tags.join(", ")}
                          onChange={(e) => setForm({ ...form, tags: e.target.value.split(",").map((s) => s.trim()) })}
                          placeholder="natural, organic, vegan"
                        />
                      </Field>
                    </div>
                  </div>
                </div>

                {/* Modal footer */}
                <div
                  className="flex gap-3 justify-end px-7 py-5 border-t"
                  style={{ borderColor: "var(--admin-border)" }}
                >
                  <button
                    onClick={() => setForm(null)}
                    className="px-5 py-2 text-[10px] tracking-widest border transition-colors duration-200"
                    style={{ borderColor: "var(--admin-border)", color: "var(--admin-text-muted)", fontFamily: "var(--font-label)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--admin-border-hover)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--admin-border)")}
                  >
                    Cancel
                  </button>
                  <button onClick={save} className="btn-admin-gold">
                    Save Product
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Delete confirmation */}
      {deleteTarget && (
        <ConfirmModal
          title="Delete Product"
          message={`Delete "${deleteTarget.title}"? This action cannot be undone.`}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
