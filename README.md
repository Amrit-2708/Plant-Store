# Urvann — Mini Plant Store (Frontend + Backend)

A mini plant catalog with search, filter, and an admin form to add plants.

## Features

- **Plant Catalog:** Grid/list of plants showing Name, Price, Categories, and Stock Availability.
- **Search & Filter:**
  - Search by name (case-insensitive).
  - Search by category keyword (e.g., searching "home decor" matches Money Plant).
  - Filter by a specific category via dropdown.
- **Admin Add Plant:**
  - Add a new plant with Name, Price, Multiple Categories, Availability, optional Image URL.
  - Client-side and server-side validation.
- **Responsive UI:** Works great on mobile and desktop, built with React functional components + hooks.
- **Loading & Error States:** Shown while fetching and on failures.
- **Database:** Seed script with 50 realistic plants.

## Tech Stack

- **Frontend:** React + Vite, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose)

---

## Getting Started

### 1) Backend

```bash
cd backend
cp .env.example .env
# Edit .env and set MONGODB_URI (local or Atlas). Default for local dev:
# MONGODB_URI=mongodb://127.0.0.1:27017/mini_plant_store

npm install
npm run seed   # seeds 50 plants
npm run dev    # starts server on http://localhost:4000
```

**API Endpoints**
- `GET /api/plants?search=&category=&inStock=true|false`
- `GET /api/plants/categories` — list of distinct categories
- `POST /api/plants` — add a plant (admin)
  - Body: `{ name, price, categories: string[]|comma-separated string, inStock: boolean, imageUrl?: string }`

### 2) Frontend

```bash
cd frontend
echo "VITE_API_URL=http://localhost:4000/api" > .env
npm install
npm run dev   # opens http://localhost:5173
```

The frontend reads the backend URL from `VITE_API_URL` (defaults to `http://localhost:4000/api` if not set).

---

## Notes

- The backend creates a text index on `name` and `categories` for efficient search.
- The search bar queries both name and categories via regex; the dropdown filters exact category (case-insensitive).
- The add form accepts categories as a comma-separated list.
- For a production setup, you would add auth for the admin route and deploy the two apps separately.
