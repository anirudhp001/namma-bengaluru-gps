# 🗺 Namma Bengaluru GPS — Dijkstra's Navigator

An **industry-ready full-stack web application** that visualises Dijkstra's shortest-path algorithm across 20 Bangalore localities in real time.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite 5 |
| Backend  | Node.js + Express 4 |
| Algorithm | Dijkstra's (server-side) |
| Styling | Vanilla CSS design system |
| HTTP | Axios (frontend → backend) |
| Security | Helmet + CORS |
| Logging | Morgan |

---

## Project Structure

```
Ada_prok/
├── backend/
│   ├── src/
│   │   ├── data/graph.js          # 20 nodes, 34 edges
│   │   ├── services/dijkstra.js   # Pure Dijkstra with step recording
│   │   ├── routes/graph.js        # REST API routes
│   │   └── index.js               # Express entry point
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/client.js          # Axios API client
│   │   ├── hooks/useDijkstra.js   # Animation state machine hook
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── MapCanvas.jsx      # Canvas renderer
│   │   │   ├── ResultCard.jsx
│   │   │   ├── LogBox.jsx
│   │   │   └── Legend.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── vite.config.js
│
└── README.md
```

---

## Getting Started

### 1. Start the Backend

```bash
cd backend
npm install        # only first time
npm run dev        # starts on http://localhost:3001
```

### 2. Start the Frontend (new terminal)

```bash
cd frontend
npm install        # only first time
npm run dev        # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/nodes` | All 20 localities with map positions |
| GET | `/api/edges` | All 34 road connections with distances |
| POST | `/api/route` | Find shortest path — body: `{ source, destination }` |

### Example: Find Route

```bash
curl -X POST http://localhost:3001/api/route \
  -H "Content-Type: application/json" \
  -d '{"source": "Majestic", "destination": "Whitefield"}'
```

Response:
```json
{
  "success": true,
  "source": "Majestic",
  "destination": "Whitefield",
  "found": true,
  "path": ["Majestic", "Shivajinagar", "MG Road", "Indiranagar", "Whitefield"],
  "totalDistanceKm": 26,
  "stepCount": 8,
  "steps": [...],
  "allDistances": {...}
}
```

---

## Features

- **Step-by-step animation** — watch Dijkstra explore nodes one by one
- **Speed control** — 1× to 5× animation speed
- **Animated path chips** — route displayed with staggered animations
- **Algorithm log** — live feed of visited nodes and distances
- **All-distances table** — final distances from source to every locality
- **Canvas map** — glow effects, dashed roads, label pills, compass rose
- **REST API** — fully decoupled backend with validation and error handling

---

## Course Context

This project was built for the **Analysis and Design of Algorithms (ADA)** course, demonstrating Dijkstra's algorithm on a real-world graph of Bangalore localities.
