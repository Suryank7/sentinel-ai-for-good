# 🦅 Supply Chain Sentinel
> **AI-Powered Resilience for the Nation's Logistics**

![Status](https://img.shields.io/badge/Status-Production_Ready-green)
![Tech](https://img.shields.io/badge/Stack-React_|_FastAPI_|_Leaflet-blue)
![Focus](https://img.shields.io/badge/Focus-AI_For_Good-orange)

**Supply Chain Sentinel** is a next-generation command center designed to monitor, predict, and protect the flow of essential goods during normal operations and catastrophic crises.

![Dashboard Preview](https://i.imgur.com/your-dashboard-screenshot-placeholder.png)
*(Note: Replace with actual screenshot)*

---

## 🚀 Key Features

### 🧠 1. AI Predictive Engine
Forecasting stock-outs days in advance using consumption pattern analysis.
- **Real-time Ingestion**: WMS & POS data streams.
- **Risk Scoring**: Automated "Days Inventory Outstanding" (DIO) calculation.

### 🚁 2. "Crisis Room" Mode (Hackathon Winner USP)
Simulates a disaster scenario (e.g., Flood, Pandemic) with a single click.
- **Visual Shift**: UI transitions to a high-contrast "War Room" theme.
- **Drone Logistics**: AI automatically plots **Drone Relief Corridors** from the nearest surplus hub to the disaster zone.

### 🎙️ 3. "Iron Man" Voice Ops
Hands-free control for field operatives.
- **Commands**: *"Show Warehouses"*, *"Critical Status"*, *"Simulate Crisis"*.
- Built on the native Web Speech API for zero-latency performance.

### 🆘 4. Last-Mile SOS Bridge
Ensuring the unconnected are heard.
- **Field Reporting**: One-tap "SOS" beacon for rural/offline nodes.
- **Priority Override**: SOS signals bypass all filters to flash as 'Critical' on the map.

---

## 🛠️ Technology Stack

| Component | Tech |
|-----------|------|
| **Frontend** | React (Vite), Tailwind CSS, Framer Motion |
| **Maps** | Leaflet.js, React-Leaflet, OpenStreetMap |
| **Backend** | Python, FastAPI, Uvicorn |
| **Database** | SQLite (Demo), SQLAlchemy ORM |
| **AI/ML** | Scikit-Learn (Forecasting Logic) |

---

## ⚡ Quick Start

### Backend
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# Install deps
pip install -r requirements.txt
# Run
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` to launch the platform.

---

## 🏛️ Project Structure

```
AI For Good/
├── backend/
│   ├── app/
│   │   ├── api/          # Endpoints (SOS, Simulation, Inventory)
│   │   ├── services/     # CRUD & Logic
│   │   └── models/       # DB Schemas
├── frontend/
│   ├── src/
│   │   ├── components/   # Map, Charts, SOSModal
│   │   ├── pages/        # Dashboard, Landing, About
│   │   └── hooks/        # functionality (Voice)
```

---

## 👥 The Team
Built with ❤️ for the **AI For Good Hackathon**.

> "The difference between a disaster and a recovery is logistics."
