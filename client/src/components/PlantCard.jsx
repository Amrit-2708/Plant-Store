import React from "react";

const fallbackImg = "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=400&auto=format&fit=crop";

export default function PlantCard({ plant }) {
  return (
    <div className="card">
      <img src={plant.imageUrl || fallbackImg} alt={plant.name} loading="lazy" />
      <div className="card-body">
        <h3 className="name">{plant.name}</h3>
        <div className="price">₹ {plant.price}</div>
        <div className="badges">
          {plant.categories?.map((c) => (
            <span key={c} className="badge">{c}</span>
          ))}
        </div>
        <div className={`stock ${plant.inStock ? "" : "oos"}`}>
          {plant.inStock ? "In Stock" : "Out of Stock"}
        </div>
      </div>
    </div>
  );
}
