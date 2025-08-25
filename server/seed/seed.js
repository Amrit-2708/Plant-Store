import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { connectDB } from "../db.js";
import Plant from "../models/Plant.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  try {
    const conn = await connectDB(process.env.MONGODB_URI);
    console.log("Mongo connected:", conn.host);

    const filePath = path.join(__dirname, "plants.json");
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);

    // Clean existing and insert fresh
    await Plant.deleteMany({});
    await Plant.insertMany(data);
    console.log(`Seeded ${data.length} plants.`);
    process.exit(0);
  } catch (e) {
    console.error("Seeding failed:", e);
    process.exit(1);
  }
}

seed();
