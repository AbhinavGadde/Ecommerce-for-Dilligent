## Overview

ShopSphere is a lightweight e-commerce experience that allows customers to browse curated products, inspect detailed specifications, and manage a shopping cart with persistent state. The solution is split into a React single-page application and a Node.js/Express API layer. MongoDB Atlas is the primary data store, with an in-memory catalog fallback so the site remains functional without a live database connection.

## System Diagram

```
Browser (React + Vite) ──HTTP──> Express API ──┬──> MongoDB Atlas
                                              └──> In-memory catalog (fallback)
```

## Technology Stack

- **Frontend:** React 19, Vite, React Router, Axios, Context API
- **Styling:** CSS modules scoped by feature files
- **State Management:** Custom `CartContext` backed by `useReducer` with localStorage persistence
- **Backend:** Node.js 22+, Express 5, Mongoose 8, Morgan, CORS, Dotenv
- **Database:** MongoDB Atlas (cluster with products collection). Optional seed script uses curated sample data.

## Frontend Architecture

- **Entry (`src/main.jsx`):** Hydrates the app with React Router and wraps it in StrictMode.
- **Layout (`src/App.jsx`):** Hosts global providers, header, route outlet, and cart drawer.
- **Routing:** Two routes are defined—a product catalog (`/`) and product detail page (`/products/:id`).
- **State:** `CartContext` centralizes cart items, quantities, totals, and persistence via localStorage. Helper hooks expose `addToCart`, `updateQuantity`, and `clearCart`.
- **Data Fetching:** `useProducts` and `useProduct` hooks call the backend through a shared Axios instance `services/api.js`. Error and loading states are handled in the UI.
- **UI Components:** Header, ProductCard, and CartDrawer components encapsulate presentation and interactions. Styling lives in `App.css` and `index.css`.
- **Responsive Design:** CSS grid and flexbox adapt layouts for mobile, tablet, and desktop breakpoints.

## Backend Architecture

- **App Setup (`src/app.js`):** Configures CORS, JSON parsing, logging, and error handling. Routes are namespaced under `/api`.
- **Server (`src/server.js`):** Boots the HTTP server after attempting a MongoDB connection (non-blocking fallback if the URI is missing or unreachable).
- **Database (`src/config/db.js`):** Connects to MongoDB Atlas using `MONGODB_URI`. Logs warnings when running in fallback mode.
- **Model (`src/models/Product.js`):** Defines the product schema (name, descriptions, price, category, sku, highlights, stock, timestamps).
- **Controllers (`src/controllers/productController.js`):** Serve products from MongoDB when available; otherwise return curated in-memory data from `src/data/products.js`. Endpoints:
  - `GET /api/health` – service heartbeat
  - `GET /api/products` – list all active products
  - `GET /api/products/:id` – fetch single product by id
- **Seed Script (`src/data/seed.js`):** Clears and repopulates the MongoDB collection with the curated dataset.

## Data Flow

1. The React app requests `/api/products` or `/api/products/:id` when the catalog or detail page mounts.
2. Express resolves the request:
   - If MongoDB is connected, it queries the `products` collection through Mongoose and returns lean documents.
   - If the database is unavailable or empty, the API responds with the in-memory catalog.
3. `CartContext` stores cart state locally and mirrors it in `localStorage` for persistence across sessions.
4. UI updates instantly for cart actions; backend is only contacted for catalog data.

## Environment & Configuration

Frontend (`frontend`):

- `VITE_API_BASE_URL` (default `http://localhost:5000/api`) – configure API host when deploying.
- Development proxy is configured in `vite.config.js` to forward `/api` calls to the backend.

Backend (`backend`):

- `PORT` – API port (5000 by default).
- `MONGODB_URI` – MongoDB Atlas connection string.
- `FRONTEND_ORIGIN` – comma-separated list of allowed origins for CORS (e.g., `http://localhost:5173`).

Store these variables in environment files (`.env`) that are not committed to source control.

## Local Development

1. **Install dependencies**
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
2. **Run the API**
   - `cd backend`
   - Set environment variables (at minimum `PORT` and `FRONTEND_ORIGIN`; optionally `MONGODB_URI`)
   - `npm run dev`
3. **Run the frontend**
   - `cd frontend`
   - Optionally set `VITE_API_BASE_URL`
   - `npm run dev`
4. Visit `http://localhost:5173` to browse the catalog. Cart interactions persist in localStorage.

## Deployment Notes

- Host the frontend on a static CDN (e.g., Vercel, Netlify) and the backend on a Node-compatible platform (e.g., Render, Railway, Azure App Service).
- Configure environment variables for production; ensure HTTPS between client and server.
- Seed the database (`npm run seed` inside `backend`) before going live to populate products.
- Consider enabling authentication, order management, and payment integrations for a production-ready release.

## Future Enhancements

- Add search, filtering, and sorting for larger catalogs.
- Integrate real payment providers (Stripe, Razorpay) and checkout flow.
- Introduce authentication for customer accounts and order history.
- Extend admin capabilities for managing inventory and orders.

