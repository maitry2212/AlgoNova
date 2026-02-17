# 🚀 AlgoNova

> AI-powered Data Structures & Algorithms Interview Simulator & Practice Platform

![Tech Stack](https://img.shields.io/badge/Frontend-React%20+%20Vite-61DAFB?style=for-the-badge&logo=react)
![Backend](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)
![AI](https://img.shields.io/badge/AI-LangChain%20+%20Groq-FF6F00?style=for-the-badge)
![TailwindCSS](https://img.shields.io/badge/Styling-TailwindCSS%20v4-38B2AC?style=for-the-badge&logo=tailwindcss)

---

## ✨ Features

### 🧠 Interview Simulator
- AI-generated DSA coding questions
- Progressive hint system (3 hints per question)
- Code execution against test cases
- Detailed AI evaluation (correctness, complexity, mistakes)
- Adaptive difficulty adjustment based on performance

### 💻 DSA Practice
- Quick-start DSA practice sessions
- AI-powered code evaluation
- Weakness analysis & recommendations
- Topic-specific practice

### 🎨 Premium UI
- Glassmorphism design inspired by Linear.app & Vercel
- Dark/Light mode toggle
- Smooth Framer Motion animations
- Toast notifications
- Responsive layout
- Score ring visualizations

### 💾 Local Persistence
- Interview history tracking
- DSA practice history
- Theme preference
- Session state management

---

## 📂 Project Structure

```
algonova/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI entry point
│   │   ├── api/
│   │   │   ├── routes_interview.py  # Interview endpoints
│   │   │   └── routes_dsa.py        # DSA practice endpoints
│   │   ├── services/
│   │   │   ├── interview_service.py # Interview business logic
│   │   │   └── dsa_service.py       # DSA business logic
│   │   ├── schemas/
│   │   │   ├── interview.py     # Interview Pydantic models
│   │   │   └── dsa.py           # DSA Pydantic models
│   │   ├── core/
│   │   │   ├── config.py        # Settings & env vars
│   │   │   └── llm.py           # LLM provider (Groq)
│   │   └── utils/
│   ├── requirements.txt
│   ├── .env
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── UI/              # Reusable components
│   │   │       ├── Button.jsx
│   │   │       ├── Card.jsx
│   │   │       ├── Modal.jsx
│   │   │       ├── Skeleton.jsx
│   │   │       └── ScoreRing.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx    # Landing page
│   │   │   ├── Interview.jsx    # Interview simulator
│   │   │   └── DSA.jsx          # DSA practice
│   │   ├── services/
│   │   │   └── api.js           # Axios API client
│   │   ├── hooks/
│   │   │   └── useLocalStorage.js
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── utils/
│   │   │   └── storage.js       # LocalStorage helpers
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css            # Design system
│   ├── .env
│   └── .env.example
│
├── notebooks/                    # Original Jupyter notebooks
└── README.md
```

---

## 🛠️ Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- [Groq API Key](https://console.groq.com)

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
.\venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and add your GROQ_API_KEY

# Start server
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

### 3. Open the app
- Frontend: http://localhost:5173
- Backend API docs: http://localhost:8000/docs
- Health check: http://localhost:8000/health

---

## 🔌 API Endpoints

### Interview Simulator
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/interview/start` | Start interview session |
| POST | `/api/interview/submit` | Submit code for evaluation |
| POST | `/api/interview/hint` | Get progressive hint |
| GET | `/api/interview/session/{id}` | Get session state |
| GET | `/api/interview/sessions` | List all sessions |

### DSA Practice
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/dsa/start` | Start practice session |
| POST | `/api/dsa/submit` | Submit answer for evaluation |
| POST | `/api/dsa/weakness` | Analyze weaknesses |
| GET | `/api/dsa/session/{id}` | Get session state |
| GET | `/api/dsa/sessions` | List all sessions |

---

## 🚀 Deployment

### Backend → Render
1. Create a **Web Service** on [Render](https://render.com)
2. Connect your GitHub repo
3. Set root directory to `backend`
4. Build command: `pip install -r requirements.txt`
5. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. Add environment variables (`GROQ_API_KEY`, `FRONTEND_URL`)

### Frontend → Vercel
1. Import project on [Vercel](https://vercel.com)
2. Set root directory to `frontend`
3. Framework preset: Vite
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`

---

## 📋 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 7, TailwindCSS v4 |
| Backend | FastAPI, Uvicorn |
| AI/LLM | LangChain, Groq (LLaMA 3.3 70B) |
| Styling | TailwindCSS v4, Framer Motion |
| Icons | Lucide React |
| HTTP | Axios |
| Notifications | React Hot Toast |
| State | LocalStorage |

---

## 📝 License

MIT License
