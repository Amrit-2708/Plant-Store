import mongoose from "mongoose";

const PlantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    categories: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "At least one category is required",
      },
    },
    inStock: { type: Boolean, default: true, index: true },
    imageUrl: { type: String, default: "" }
  },
  { timestamps: true }
);

// Text index for search on name + categories
PlantSchema.index({ name: "text", categories: "text" });

export default mongoose.model("Plant", PlantSchema);
