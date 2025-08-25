import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className="input"
      placeholder="Search plants by name or category (e.g., 'home decor', 'succulent')"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
