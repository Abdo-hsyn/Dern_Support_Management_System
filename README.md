# Dern-Support Management System

A full-stack Computer Repair & Technical Support Management System built with **React 19**, **Node.js/Express**, and **MySQL**.

---

## Project Structure

```
dern-support/
├── backend/
│   ├── config/
│   │   └── db.js                  # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js      # Register, login, logout, me
│   │   ├── repairController.js    # CRUD for repair requests
│   │   ├── assignmentController.js# Assign technicians
│   │   ├── noteController.js      # Add technician notes
│   │   ├── userController.js      # User CRUD (admin)
│   │   └── reportController.js    # Dashboard analytics
│   ├── middleware/
│   │   └── auth.js                # JWT protect + RBAC authorize
│   ├── routes/
│   │   ├── auth.js
│   │   ├── repairs.js
│   │   ├── assignments.js
│   │   ├── users.js
│   │   └── reports.js
│   ├── database.sql               # Full schema + seed data
│   ├── server.js                  # Express app entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── api/
        │   └── axios.js           # Axios instance with interceptors
        ├── components/
        │   ├── common/
        │   │   ├── ProtectedRoute.jsx
        │   │   ├── StatusBadge.jsx
        │   │   └── Spinner.jsx
        │   └── layout/
        │       ├── Navbar.jsx
        │       └── Layout.jsx
        ├── hooks/
        │   └── useAuth.js         # Auth context (login/register/logout)
        ├── pages/
        │   ├── auth/
        │   │   ├── Login.jsx
        │   │   └── Register.jsx
        │   ├── customer/
        │   │   ├── CustomerDashboard.jsx
        │   │   ├── CustomerRepairs.jsx
        │   │   ├── CreateRepair.jsx
        │   │   └── RepairDetail.jsx
        │   ├── technician/
        │   │   ├── TechnicianDashboard.jsx
        │   │   ├── TechnicianRepairs.jsx
        │   │   └── TechRepairDetail.jsx
        │   ├── staff/
        │   │   ├── StaffDashboard.jsx
        │   │   ├── StaffRepairs.jsx
        │   │   └── StaffRepairDetail.jsx
        │   ├── admin/
        │   │   ├── AdminDashboard.jsx
        │   │   ├── AdminUsers.jsx
        │   │   └── AdminReports.jsx
        │   └── ErrorPages.jsx
        ├── App.jsx                # React Router configuration
        ├── index.js               # Entry point
        └── index.css              # Global design system styles
```

---

## Prerequisites

- **Node.js** v18+
- **MySQL** 8.0+
- **npm** v9+

---

## Database Setup

1. Open MySQL client (MySQL Workbench, DBeaver, or CLI):

```sql
mysql -u root -p
```

2. Run the schema file:

```sql
source /path/to/dern-support/backend/database.sql
```

Or via CLI:

```bash
mysql -u root -p < backend/dern-support.sql
```

This creates:
- `dern-support` database
- All 5 tables: `users`, `technicians`, `repairs`, `assignments`, `repair_notes`
- Seed data with 1 admin, 2 staff, 3 technicians, 3 customers, and 5 sample repairs

---

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=dern-support
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

Start the server:

```bash
npm run dev      # Development (nodemon)
npm start        # Production
```

API runs at: `http://localhost:5000`

Health check: `GET http://localhost:5000/api/health`

---

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the app:

```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## Demo Accounts

All demo accounts use the password: **`password`**

| Role       | Email                        |
|------------|------------------------------|
| Admin      | admin@dern-support.com       |
| Staff      | sarah@dern-support.com       |
| Technician | alex@dern-support.com        |
| Customer   | john@example.com             |

---

## API Endpoints

### Authentication
| Method | Endpoint            | Access  | Description         |
|--------|---------------------|---------|---------------------|
| POST   | /api/auth/register  | Public  | Register customer   |
| POST   | /api/auth/login     | Public  | Login any role      |
| POST   | /api/auth/logout    | Auth    | Logout              |
| GET    | /api/auth/me        | Auth    | Get current user    |

### Repairs
| Method | Endpoint              | Access                   |
|--------|-----------------------|--------------------------|
| GET    | /api/repairs          | All authenticated        |
| GET    | /api/repairs/:id      | All authenticated        |
| POST   | /api/repairs          | Customer only            |
| PUT    | /api/repairs/:id      | Staff, Admin, Tech, Cust |
| POST   | /api/repairs/:id/notes| Technician only          |

### Assignments
| Method | Endpoint          | Access       |
|--------|-------------------|--------------|
| GET    | /api/assignments  | Staff, Admin |
| POST   | /api/assignments  | Staff, Admin |

### Users
| Method | Endpoint               | Access |
|--------|------------------------|--------|
| GET    | /api/users             | Admin  |
| GET    | /api/users/technicians | Staff, Admin |
| POST   | /api/users             | Admin  |
| PUT    | /api/users/:id         | Admin  |
| DELETE | /api/users/:id         | Admin  |

### Reports
| Method | Endpoint                 | Access       |
|--------|--------------------------|--------------|
| GET    | /api/reports/dashboard   | Admin, Staff |

---

## User Role Features

### Customer
- Register / Login
- Submit repair requests (device type, title, description, preferred date)
- View all own repairs with status filtering
- View repair details with technician notes and status timeline

### Technician
- Login
- View all assigned repairs
- Update repair status (Assigned → In Progress → Completed)
- Add repair notes (auto-transitions status to In Progress)

### Staff
- View and search all repairs
- Filter repairs by status
- Assign technicians to repairs inline or via detail page
- View customer details and repair notes

### Admin
- Full analytics dashboard (user stats, repair breakdown, uptime)
- Technician performance tracking with completion rates
- Complete user CRUD (create/edit/delete all roles)
- Reports page with progress visualizations

---

## Security Features

- **JWT Authentication** — Tokens stored in localStorage, attached via Axios interceptor
- **bcryptjs** — Passwords hashed with salt rounds = 10
- **RBAC Middleware** — `protect` + `authorize(...roles)` on all protected routes
- **Auto-logout** — 401 responses trigger automatic token cleanup and redirect
- **Input validation** — Required field checks on all POST/PUT endpoints
- **CORS** — Configured to allow only the frontend origin

---

## Technology Stack

| Layer    | Technology                               |
|----------|------------------------------------------|
| Frontend | React 19, React Router v6, Axios, Bootstrap 5, Bootstrap Icons |
| Backend  | Node.js, Express.js 4                    |
| Database | MySQL 8 with mysql2/promise              |
| Auth     | JWT (jsonwebtoken), bcryptjs             |
| Dev      | nodemon, dotenv                          |
