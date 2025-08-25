import React from "react";
import PlantCard from "./PlantCard";

export default function PlantGrid({ plants = [] }) {
  if (!plants.length) {
    return <p style={{ color: '#9ca3af' }}>No plants found.</p>;
  }
  return (
    <div className="grid">
      {plants.map((p) => (
        <PlantCard key={p._id || p.name} plant={p} />
      ))}
    </div>
  );
}
