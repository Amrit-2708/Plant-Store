import express from "express";
import Plant from "../models/Plant.js";

const router = express.Router();

// GET /api/plants
// Query params: search, category, inStock
router.get("/", async (req, res, next) => {
  try {
    const { search = "", category = "", inStock } = req.query;
    const filters = {};

    if (search) {
      const regex = new RegExp(search, "i");
      filters.$or = [{ name: regex }, { categories: regex }];
    }

    if (category) {
      filters.categories = { $in: [new RegExp(`^${category}$`, "i")] };
    }

    if (typeof inStock !== "undefined") {
      if (inStock === "true") filters.inStock = true;
      else if (inStock === "false") filters.inStock = false;
    }

    const plants = await Plant.find(filters).sort({ createdAt: -1 });
    res.json({ count: plants.length, data: plants });
  } catch (e) {
    next(e);
  }
});

// GET /api/plants/categories -> distinct list
router.get("/categories", async (_req, res, next) => {
  try {
    const categories = await Plant.distinct("categories");
    // Sort case-insensitively
    categories.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
    res.json({ categories });
  } catch (e) {
    next(e);
  }
});

// POST /api/plants -> add plant (admin)
router.post("/", async (req, res, next) => {
  try {
    const { name, price, categories, inStock = true, imageUrl = "" } = req.body;

    // Basic validation
    const errors = [];
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      errors.push("Name must be at least 2 characters.");
    }
    const p = Number(price);
    if (Number.isNaN(p) || p < 0) {
      errors.push("Price must be a non-negative number.");
    }
    let cats = categories;
    if (typeof cats === "string") {
      cats = cats.split(",").map((c) => c.trim()).filter(Boolean);
    }
    if (!Array.isArray(cats) || cats.length === 0) {
      errors.push("Provide at least one category.");
    }
    const stockBool = Boolean(inStock);

    if (errors.length) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const created = await Plant.create({
      name: name.trim(),
      price: p,
      categories: cats,
      inStock: stockBool,
      imageUrl,
    });
    res.status(201).json(created);
  } catch (e) {
    next(e);
  }
});

export default router;
