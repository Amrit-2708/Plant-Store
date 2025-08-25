import React, { useState } from "react";
import api from "../api";

export default function AddPlantForm({ onSuccess }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categories, setCategories] = useState("");
  const [inStock, setInStock] = useState(true);
  const [imageUrl, setImageUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState([]);
  const [message, setMessage] = useState("");

  function validate() {
    const errs = [];
    if (!name || name.trim().length < 2) errs.push("Name must be at least 2 characters.");
    const p = Number(price);
    if (Number.isNaN(p) || p < 0) errs.push("Price must be a non-negative number.");
    const cats = categories.split(",").map((c) => c.trim()).filter(Boolean);
    if (cats.length === 0) errs.push("Provide at least one category (comma-separated).");
    if (imageUrl && !/^https?:\/\//i.test(imageUrl)) errs.push("Image URL must start with http or https.");
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    const errs = validate();
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setErrors([]);
    try {
      const res = await api.post("/plants", {
        name,
        price: Number(price),
        categories: categories.split(",").map((c) => c.trim()).filter(Boolean),
        inStock,
        imageUrl,
      });
      setMessage(`Added: ${res.data.name}`);
      setName("");
      setPrice("");
      setCategories("");
      setInStock(true);
      setImageUrl("");
      onSuccess?.();
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Failed to add plant";
      const errs = e?.response?.data?.errors || [];
      setErrors([msg, ...errs]);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h3 style={{ margin: 0, marginBottom: 10 }}>➕ Admin — Add New Plant</h3>
      {message && <div style={{ marginBottom: 8, color: '#34d399' }}>{message}</div>}
      {errors.length > 0 && (
        <div className="error-banner">
          {errors.map((e, i) => <div key={i}>• {e}</div>)}
        </div>
      )}
      <form className="form-grid" onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input className="input1" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Money Plant" />
        </div>
        <div>
          <label>Price (₹)</label>
          <input className="input1" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., 299" />
        </div>
        <div className="full">
          <label>Categories</label>
          <input className="input1" value={categories} onChange={(e) => setCategories(e.target.value)} placeholder="Comma separated (Indoor, Air Purifying, ...)" />
          <div className="helper">Users can search by these keywords. Example: "Indoor, Air Purifying, Home Decor"</div>
        </div>
        <div>
          <label>Availability</label>
          <select className="input1" value={inStock ? "true" : "false"} onChange={(e) => setInStock(e.target.value === "true")}>
            <option value="true">In Stock</option>
            <option value="false">Out of Stock</option>
          </select>
        </div>
        <div>
          <label>Image URL (optional)</label>
          <input className="input1" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
        </div>
        <div className="full" style={{ display: "flex", gap: 8 }}>
          <button className="button" disabled={submitting} type="submit">
            {submitting ? "Adding..." : "Add Plant"}
          </button>
          <button className="button secondary" type="button" onClick={() => {
            setName(""); setPrice(""); setCategories(""); setInStock(true); setImageUrl(""); setErrors([]); setMessage("");
          }}>Reset</button>
        </div>
      </form>
    </div>
  );
}
