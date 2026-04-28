import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { addProduct, deleteProduct, updateProduct, uploadImages } from "../services/adminService";
import { Pencil, Trash2, X } from "lucide-react";

const CATEGORY_ALIASES = {
  "womans fashion": "Women's Fashion",
  "women fashion": "Women's Fashion",
  "women's fashion": "Women's Fashion",
  "mens fashion": "Men's Fashion",
  "men fashion": "Men's Fashion",
  "men's fashion": "Men's Fashion",
};

const normalizeCategory = (value) => {
  const raw = typeof value === "string" ? value.trim() : "";
  if (!raw) return "";

  const normalizedSpaces = raw.replace(/\s+/g, " ");
  const key = normalizedSpaces.toLowerCase();
  return CATEGORY_ALIASES[key] || normalizedSpaces;
};

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    discountPrice: "",
    category: "",
    imageUrls: [],
    description: "",
  });
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [existingCategories, setExistingCategories] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const productsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productsData);

      const categories = Array.from(
        new Set(
          productsData
            .map((product) => normalizeCategory(product.category))
            .filter(Boolean)
        )
      );
      setExistingCategories(categories);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setFormData((prev) => ({ ...prev, imageUrls: [] }));
    const newPreviews = selectedFiles.map((file) => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const removePreview = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setFiles(newFiles);
    setPreviews(newPreviews);

    if (files.length === 0) {
      setFormData((prev) => ({
        ...prev,
        imageUrls: Array.isArray(prev.imageUrls)
          ? prev.imageUrls.filter((_, i) => i !== index)
          : [],
      }));
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageUrls = Array.isArray(formData.imageUrls)
        ? formData.imageUrls
        : formData.imageUrls
        ? [formData.imageUrls]
        : [];

      if (files.length > 0) {
        imageUrls = await uploadImages(files);
      }

      const productData = {
        ...formData,
        imageUrls,
        category: normalizeCategory(formData.category),
        price: Number(formData.price),
        discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
      };

      if (isEditing) {
        await updateProduct(editId, productData);
        showMessage("success", "Product updated successfully!");
        setIsEditing(false);
        setEditId(null);
      } else {
        await addProduct(productData);
        showMessage("success", "Product added successfully!");
      }

      setFormData({
        name: "",
        price: "",
        discountPrice: "",
        category: "",
        imageUrls: [],
        description: "",
      });
      setFiles([]);
      setPreviews([]);
    } catch (error) {
      console.error("Error saving product:", error);
      showMessage("error", "Error saving product. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setIsEditing(true);
    setEditId(product.id);
    setFormData({
      name: product.name || "",
      price: product.price || "",
      discountPrice: product.discountPrice || "",
      category: product.category || "",
      imageUrls: product.imageUrls || [product.imageUrl].filter(Boolean),
      description: product.description || "",
    });
    setPreviews(product.imageUrls || [product.imageUrl].filter(Boolean));
    setFiles([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      price: "",
      discountPrice: "",
      category: "",
      imageUrls: [],
      description: "",
    });
    setFiles([]);
    setPreviews([]);
    setIsEditing(false);
    setEditId(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteProduct(id);
        setProducts((prev) => prev.filter((product) => product.id !== id));
        showMessage("success", "Product deleted successfully!");
      } catch (error) {
        showMessage("error", "Error deleting product.");
      }
    }
  };

  const inputClass = "w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50";
  const labelClass = "mb-1 block text-sm font-medium text-zinc-300";

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-zinc-50">Admin Panel</h1>

      {message.text && (
        <div
          className={`mb-6 rounded-md px-4 py-3 text-sm font-medium ${
            message.type === "success" ? "border border-cyan-500/40 bg-cyan-500/10 text-cyan-300" : "border border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-lg border border-zinc-800 bg-[#111111] p-6">
            <h2 className="mb-6 text-xl font-bold text-zinc-50">
              {isEditing ? "Edit Product" : "Add New Product"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={labelClass}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Product Name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className={labelClass}>Discount ($)</label>
                  <input
                    type="number"
                    name="discountPrice"
                    value={formData.discountPrice}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  list="category-suggestions"
                  required
                  className={inputClass}
                  placeholder="E.g., Electronics, Men's Fashion"
                />
                <datalist id="category-suggestions">
                  {existingCategories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className={labelClass}>Product Images</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className={inputClass}
                />
                {previews.length > 0 && (
                  <div className="mt-4 grid grid-cols-4 gap-2">
                    {previews.map((preview, index) => (
                      <div key={index} className="relative">
                        <img
                          src={preview}
                          alt={`Preview ${index + 1}`}
                          className="h-20 w-20 rounded object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removePreview(index)}
                          className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className={labelClass}>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="3"
                  className={inputClass}
                  placeholder="Product details..."
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-bold tracking-wide text-zinc-950 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-cyan-500/50 disabled:opacity-70"
                >
                  {loading ? "Saving..." : isEditing ? "Update Product" : "Add Product"}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-lg border border-zinc-600 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500/50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-lg border border-zinc-800 bg-[#111111]">
            <div className="border-b border-zinc-800 px-6 py-4">
              <h2 className="text-xl font-bold text-zinc-50">Product List</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-zinc-300">
                <thead className="bg-zinc-950 text-xs uppercase text-zinc-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">Product</th>
                    <th scope="col" className="px-6 py-3">Price</th>
                    <th scope="col" className="px-6 py-3">Category</th>
                    <th scope="col" className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-zinc-400">
                        No products found. Add one to get started.
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr key={product.id} className="border-b border-zinc-800 bg-[#111111] hover:bg-zinc-900">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.imageUrls?.[0] || product.imageUrl || "https://via.placeholder.com/40"}
                              alt={product.name}
                              className="h-10 w-10 rounded-md border border-zinc-700 object-cover"
                            />
                            <div className="font-medium text-zinc-100">{product.name}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col">
                            <span className="font-medium text-cyan-300">${product.discountPrice || product.price}</span>
                            {product.discountPrice && (
                              <span className="text-xs text-zinc-500 line-through">${product.price}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-zinc-300">{product.category}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleEdit(product)}
                              className="rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-cyan-300"
                              aria-label="Edit"
                            >
                              <Pencil size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="rounded-lg bg-cyan-400 p-2 text-zinc-950 transition duration-300 hover:shadow-glow"
                              aria-label="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
