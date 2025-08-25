import React, { useEffect, useMemo, useState } from "react";
import api from "./api";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import PlantGrid from "./components/PlantGrid";
import AddPlantForm from "./components/AddPlantForm";
import Loader from "./components/Loader";
import ErrorBanner from "./components/ErrorBanner";

export default function App() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  async function fetchPlants(params = {}) {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/plants", { params });
      setPlants(res.data.data || []);
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to fetch plants");
    } finally {
      setLoading(false);
    }
  }

  async function fetchCategories() {
    try {
      const res = await api.get("/plants/categories");
      setCategories(res.data.categories || []);
    } catch (e) {
      // non-fatal
      console.warn("Failed to fetch categories", e.message);
    }
  }

  useEffect(() => {
    fetchPlants();
    fetchCategories();
  }, []);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    fetchPlants(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category]);

  const handleAddSuccess = () => {
    fetchPlants({ search, category });
    fetchCategories();
  };

  return (
    <div className="container">
      <Header />

      <div className="header">
        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter
            options={categories}
            value={category}
            onChange={setCategory}
          />
          <button className="button secondary" onClick={() => { setSearch(""); setCategory(""); }}>
            Clear
          </button>
        </div>
      </div>

      {error && <ErrorBanner message={error} />}
      {loading ? <Loader /> : <PlantGrid plants={plants} />}

      <div className="section">
        <AddPlantForm onSuccess={handleAddSuccess} />
      </div>
    </div>
  );
}
