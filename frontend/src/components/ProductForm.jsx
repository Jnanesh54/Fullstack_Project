import { useEffect, useState } from "react";
import { createProduct, updateProduct } from "../services/product.service";

const initialState = {
  name: "",
  idx: "",
  price: "",
};

export default function ProductForm({
  selectedProduct,
  setSelectedProduct,
  fetchProducts,
}) {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (selectedProduct) {
      setFormData({
        name: selectedProduct.name || "",
        idx: selectedProduct.idx || "",
        price: selectedProduct.price || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [selectedProduct]);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const productData = {
        name: formData.name,
        idx: Number(formData.idx),
        price: Number(formData.price),
      };

      if (selectedProduct) {
        await updateProduct(selectedProduct._id, productData);
      } else {
        await createProduct(productData);
      }

      await fetchProducts();

      setFormData(initialState);
      setSelectedProduct(null);
    } catch (error) {
      console.log("SAVE PRODUCT ERROR:", error.message);
    }
  }

  function handleCancel() {
    setFormData(initialState);
    setSelectedProduct(null);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-3xl shadow-lg border border-slate-200 mb-5"
    >
      <h2 className="text-2xl font-semibold text-slate-900 mb-4">
        {selectedProduct ? "Update Product" : "Add Product"}
      </h2>

      <div className="mb-4">
        <label className="block mb-2 font-semibold text-slate-700">Product Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          className="border border-slate-300 bg-slate-50 w-full p-3 rounded-xl transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold text-slate-700">Product Idx</label>
        <input
          type="number"
          name="idx"
          value={formData.idx}
          onChange={handleChange}
          placeholder="Enter product index"
          className="border border-slate-300 bg-slate-50 w-full p-3 rounded-xl transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block mb-2 font-semibold text-slate-700">Price</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Enter price"
          className="border border-slate-300 bg-slate-50 w-full p-3 rounded-xl transition focus:border-slate-400 focus:ring-2 focus:ring-slate-100"
          required
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-full border border-slate-300 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          {selectedProduct ? "Update Product" : "Create Product"}
        </button>

        {selectedProduct && (
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}