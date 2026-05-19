# TaskFlow — Full-Stack Task Management App

A clean, production-ready task management web application built with **React + Vite**, **Node.js + Express**, **MongoDB Atlas**, and **Firebase Google Authentication**.

---

## 📁 Folder Structure

```
taskflow/
├── frontend/                  # React + Vite app (deploy to Vercel)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FilterBar.jsx  # Status filter pills
│   │   │   ├── Navbar.jsx     # Top navigation bar
│   │   │   ├── TaskCard.jsx   # Single task card with status dropdown
│   │   │   ├── TaskForm.jsx   # Create task form
│   │   │   └── TaskList.jsx   # Task list with loading/empty states
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Firebase auth state provider
│   │   ├── hooks/
│   │   │   └── useTasks.js    # Task fetch/create/update logic
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx  # Google Sign-In page
│   │   │   └── DashboardPage.jsx # Main task dashboard
│   │   ├── utils/
│   │   │   ├── api.js         # API helper with auto auth headers
│   │   │   └── firebase.js    # Firebase client init
│   │   ├── App.jsx            # Router + protected routes
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles + Tailwind
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .env.example
│
└── backend/                   # Express API (deploy to Render)
    ├── config/
    │   ├── db.js              # MongoDB Atlas connection
    │   └── firebase.js        # Firebase Admin SDK init
    ├── middleware/
    │   └── auth.js            # Firebase token verification
    ├── models/
    │   └── Task.js            # Mongoose Task schema
    ├── routes/
    │   └── tasks.js           # GET, POST, PATCH /tasks
    ├── server.js              # Express app entry point
    ├── package.json
    └── .env.example
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Google Sign-In | Firebase Authentication with popup |
| ✅ Create Task | Title (required), description (optional), initial status |
| 📋 View Tasks | Cards with status indicator, description, date |
| 🔄 Update Status | Inline dropdown: Planned → In Progress → Complete |
| 🔍 Filter Tasks | Filter by any status or view all |
| 📊 Status Summary | Live counts per status |
| ⚡ Loading states | Skeleton cards while fetching |
| 💬 Toast messages | Success/error feedback on every action |
| 📱 Responsive | Works on mobile, tablet, desktop |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| Auth | Firebase Authentication (Google Sign-In) |
| Notifications | react-hot-toast |
| Deployment | Vercel (frontend), Render (backend) |

---

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- A MongoDB Atlas account (free tier works)
- A Firebase project with Google Auth enabled

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

---

### 2. Firebase Setup

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project (or use existing)
3. Go to **Authentication → Sign-in method → Google** → Enable it
4. Go to **Project Settings → Your Apps** → Add a Web App
   - Copy the `firebaseConfig` values → these go in your **frontend `.env`**
5. Go to **Project Settings → Service Accounts** → Generate new private key
   - Download the JSON → extract `project_id`, `private_key`, `client_email` → these go in your **backend `.env`**

---

### 3. MongoDB Atlas Setup

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster
3. Create a database user with read/write access
4. Whitelist your IP (or use `0.0.0.0/0` for dev)
5. Get the connection string: **Connect → Drivers → Node.js**
6. Replace `<username>` and `<password>` in the connection string
msshriharini_db_user
KlrClH9nJ2suSidq
mongodb+srv://msshriharini_db_user:KlrClH9nJ2suSidq@cluster0.hcbaatn.mongodb.net/?appName=Cluster0

---

### 4. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Fill in the values in .env
npm run dev
```

Backend runs on `http://localhost:5000`

**Backend `.env` values:**
```env
MONGODB_URI=mongodb+srv://...
PORT=5000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FRONTEND_URL=http://localhost:5173
```

---

### 5. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Fill in the values in .env
npm run dev
```

Frontend runs on `http://localhost:5173`

**Frontend `.env` values:**
```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

---

## 🌐 Deployment Instructions

### Deploy Backend → Render

1. Push your `backend/` folder to a GitHub repo
2. Go to [https://render.com](https://render.com) → New → **Web Service**
3. Connect your GitHub repo
4. Configure:
   - **Build command:** `npm install`
   - **Start command:** `node server.js`
   - **Environment:** Node
5. Add all **environment variables** from `.env` in the Render dashboard
6. Deploy — note your service URL (e.g., `https://taskflow-api.onrender.com`)

> ⚠️ Free Render services spin down after inactivity. Expect ~30s cold start.

---

### Deploy Frontend → Vercel

1. Push your `frontend/` folder to a GitHub repo
2. Go to [https://vercel.com](https://vercel.com) → New Project → Import repo
3. Vercel auto-detects Vite. Set:
   - **Framework:** Vite
   - **Root directory:** `frontend/` (if monorepo)
4. Add **Environment Variables** in Vercel dashboard:
   - Set `VITE_API_URL` to your Render backend URL
   - Add all other `VITE_FIREBASE_*` variables
5. Deploy

---

### Post-Deployment: Update CORS

In your backend `.env` on Render, update:
```env
FRONTEND_URL=https://your-app.vercel.app
```
Then redeploy the backend.

---

### Firebase Authorized Domains

In Firebase Console → Authentication → Settings → **Authorized domains**, add:
```
your-app.vercel.app
```

---

## 📡 API Reference

All routes require `Authorization: Bearer <firebase_id_token>` header.

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/tasks` | Get all tasks for current user |
| `GET` | `/tasks?status=Planned` | Filter tasks by status |
| `POST` | `/tasks` | Create a new task |
| `PATCH` | `/tasks/:id` | Update task (status, title, description) |
| `GET` | `/health` | Health check (no auth required) |

**POST /tasks body:**
```json
{
  "title": "Finish project",
  "description": "Optional details here",
  "status": "Planned"
}
```

**PATCH /tasks/:id body:**
```json
{
  "status": "In Progress"
}
```

---

## ⚙️ Environment Variable Reference

### Backend
| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `PORT` | Server port (default: 5000) |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_PRIVATE_KEY` | Firebase service account private key |
| `FIREBASE_CLIENT_EMAIL` | Firebase service account email |
| `FRONTEND_URL` | Frontend URL for CORS |

### Frontend
| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |
| `VITE_FIREBASE_API_KEY` | Firebase web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

---

## 🧠 Assumptions Made

1. **Single user per task** — Tasks are scoped to the authenticated user by Firebase UID; no sharing or team features.
2. **Google Sign-In only** — Email/password auth is out of scope to keep the implementation simple.
3. **No task deletion** — Delete is omitted to keep the MVP surface small; easily addable by following the same pattern as `PATCH`.
4. **No pagination** — All tasks for a user are returned in one response. Suitable for typical personal task volumes.
5. **Soft status model** — Status updates replace the value; no history/audit log is maintained.
6. **MongoDB Atlas free tier** — M0 cluster with 512 MB is assumed sufficient for a personal task app.
7. **Firebase tokens are short-lived** — The `firebase.getIdToken()` call in `api.js` handles auto-refresh.

---

## ⚠️ Known Limitations

1. **No offline support** — App requires an active internet connection.
2. **No task editing beyond status** — Title and description cannot be edited after creation from the UI (API supports PATCH, UI doesn't expose it).
3. **No task deletion UI** — Backend could support DELETE but there's no UI.
4. **No sorting/ordering controls** — Tasks are always shown newest-first.
5. **Render cold starts** — Free Render tier spins down after inactivity; first request after downtime may be slow (~30s).
6. **No refresh token persistence** — If Firebase token is invalid and refresh fails, user must re-login.
7. **No test suite** — Unit/integration tests are not included to stay within scope.

---

## 🤖 AI Usage Summary

### AI Tools Used
- **Claude (Anthropic)** — Primary development assistant

### How AI Was Used
- Generating the full-stack boilerplate (Express server, Mongoose model, React component tree)
- Writing Firebase Admin token verification middleware
- Designing the Tailwind CSS component styles and animation utilities
- Drafting the `useTasks` custom hook pattern
- Writing all inline code comments for readability
- Generating this README with setup, deployment, and API documentation

### Example Prompts Used
- *"Build a full-stack Task Management web application using React, Node.js, Express, MongoDB, and Firebase Google Authentication with the following requirements…"*
- *"Generate a Mongoose schema for a Task with title, description, status enum, userId, and timestamps"*
- *"Write an Express middleware that verifies Firebase ID tokens using firebase-admin"*
- *"Create a useTasks React hook that manages fetch, create, and status-update for tasks with optimistic updates"*

### Manual Fixes / Modifications
- Adjusting CORS origin array to include both localhost dev and production URLs
- Setting `referrerPolicy="no-referrer"` on Google profile image to prevent auth errors
- Configuring `FIREBASE_PRIVATE_KEY` `.replace(/\\n/g, "\n")` to handle escaped newlines from `.env` files
- Choosing `Syne` + `DM Sans` as the font pairing for a distinctive, non-generic look
- Fine-tuning Tailwind animation delays on the task list for staggered card entry

---

## 🔧 Extending the App

Some ideas for next steps:

- **Delete task** — Add `DELETE /tasks/:id` backend route and a delete button on `TaskCard`
- **Edit task** — Add an edit modal using the existing PATCH endpoint
- **Due dates** — Add a `dueDate` field to the schema and display overdue indicators
- **Drag-and-drop** — Use `@dnd-kit/core` to reorder tasks
- **Tags/labels** — Add a `tags` array field for categorisation
- **Pagination** — Use `mongoose-paginate-v2` for large task lists
