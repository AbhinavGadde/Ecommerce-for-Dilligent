## ShopSphere E-Commerce

ShopSphere is a sample e-commerce experience where visitors can browse curated products, inspect detailed specs, and maintain a persistent shopping cart. The project ships with a React frontend, an Express backend, and optional MongoDB Atlas integration.

### Project Structure

- `frontend/` – React + Vite single-page app (catalog, product detail, cart drawer)
- `backend/` – Express API with MongoDB support and in-memory fallback data
- `docs/` – Architecture overview and prompts log

### Getting Started

1. **Install dependencies**
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
2. **Configure environment**
   - Backend: set `PORT`, `FRONTEND_ORIGIN`, and optionally `MONGODB_URI`
   - Frontend: set `VITE_API_BASE_URL` if the API is hosted externally
3. **Run services**
   ```bash
   # Terminal 1
   cd backend
   npm run dev

   # Terminal 2
   cd frontend
   npm run dev
   ```
4. Navigate to `http://localhost:5173` to explore the storefront.

### Additional Resources

- `docs/architecture.md` – detailed architecture, data flow, and deployment notes
- `docs/prompts.md` – prompts that influenced the implementation

