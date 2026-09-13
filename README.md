# ⚛️ Emp360 — Frontend Client

A modern, responsive Single Page Application (SPA) for the **Emp360 Employee & Workforce Management System**, built with React 18 and Vite.

---

## 🚀 Quick Start

### 1. Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher
* Ensure the **Backend API** is running on port `2027` ([backend branch](https://github.com/TheRJHub/Emp360/tree/backend)).

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

* The application will launch at: **`http://localhost:5173`**
* To expose over your local network:
  ```bash
  npm run dev -- --host
  ```

---

## 🛠️ Tech Stack & Architecture

* **Framework**: React 18.3.1 (Hooks & Context API)
* **Build Tool**: Vite 5.4.2 (Fast HMR & Optimized Bundler)
* **Icons**: [Lucide React](https://lucide.dev/)
* **Styling**: Vanilla CSS Design Tokens (Dark Theme Glassmorphism)
* **Celebration Effects**: Canvas Confetti

---

## 📁 Project Structure

```
├── index.html              # HTML entry template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite config & API reverse-proxy settings
└── src/
    ├── api/
    │   └── client.js       # Unified fetch client for Spring Boot REST endpoints
    ├── components/
    │   ├── ApplyLeaveModal.jsx       # Employee PTO / Leave submission modal
    │   ├── AssignDutyModal.jsx       # Task & Duty assignment modal
    │   ├── Dashboard.jsx             # Metric cards, statistics & recent activity
    │   ├── DutyManagement.jsx        # Duty tracker & delegation grid
    │   ├── EmployeeDetailModal.jsx   # Detailed employee profile view
    │   ├── EmployeeList.jsx          # Searchable, filterable employee directory
    │   ├── EmployeeModal.jsx         # Employee onboarding / creation form
    │   ├── LeaveManagement.jsx       # Leave approval queue & status updates
    │   ├── LoginModal.jsx            # Multi-role authentication modal
    │   ├── ManagerList.jsx           # Department manager directory
    │   ├── ManagerModal.jsx          # Manager creation form
    │   ├── Navbar.jsx                # Top bar with status indicator & quick switcher
    │   ├── Sidebar.jsx               # Navigation bar with live badge counts
    │   └── Toast.jsx                 # Dynamic notification popups
    ├── context/
    │   └── AuthContext.jsx # Global JWT session & user state management
    ├── App.jsx             # Main router & layout orchestrator
    ├── index.css           # Global design system & theme variables
    └── main.jsx            # React root DOM renderer
```

---

## 🔑 Test Login Credentials

Once the backend is started, sign in using any pre-seeded account:

| Role | Username / Identifier | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Full enterprise control, onboarding approvals, manager CRUD |
| **Manager** | `manager1` or `manager2` | `manager123` | Department oversight, duty dispatch, leave approvals |
| **Employee** | `john_doe` or `sarah_connor` | `john123` / `sarah123` | Profile view, assigned duties, leave applications |

---

## 📦 Build for Production

```bash
# Build production bundle
npm run build

# Preview production build locally
npm run preview
```
Output bundle is written to the `dist/` directory.
