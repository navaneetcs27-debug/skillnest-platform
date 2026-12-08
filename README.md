# SkillNest — Mini Product Platform (MERN Stack)

SkillNest is a full-stack web platform built with **MongoDB, Express, React, and Node.js** that helps students discover short courses and live workshops, enroll in cohorts, track learning progress, and enables administrators to manage the catalog via a dedicated Admin Studio.

## Features

- **Landing Page (`/`)**: Hero overview, track navigation, and featured courses & workshops loaded from MongoDB.
- **Course & Workshop Catalog (`/courses`)**: Live search, category filter, format filter (`course` / `workshop`), difficulty filter, and sorting.
- **Course Detail View (`/courses/:id`)**: Full overview, learning outcomes, syllabus breakdown, seat availability, and one-click **Enroll / Leave** flow.
- **JWT Authentication (`/login`, `/register`)**: Secure password hashing (`bcryptjs`), signed Bearer JWTs, role-based access control (`student` / `admin`), and quick demo credential buttons.
- **Student Dashboard (`/dashboard`)**: View enrolled offerings, track progress (`+25% Progress` / completion state), and unenroll.
- **Admin Dashboard (`/admin`)**: Platform metrics and full **Create, Read, Update, Delete (CRUD)** management for courses and workshops.

## Project Structure

```text
c:\mini web project
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── api/client.js       # Fetch wrapper + auth/course/enrollment APIs
│   │   ├── components/         # Navbar, Footer, CourseCard, CourseFormModal, ProtectedRoute
│   │   ├── context/            # AuthContext (JWT hydration & session helpers)
│   │   ├── pages/              # Landing, Courses, CourseDetail, Login, Register, Dashboards
│   │   ├── styles/index.css    # Responsive design system
│   │   └── utils/formatters.js
│   ├── .env.example
│   └── vite.config.js
└── server/                     # Node.js + Express + MongoDB backend
    ├── src/
    │   ├── config/db.js        # Mongoose connection helper
    │   ├── controllers/        # authController, courseController, enrollmentController
    │   ├── middleware/         # JWT auth, admin guard, error handler
    │   ├── models/             # User, Course, Enrollment schemas
    │   ├── routes/             # /api/auth, /api/courses, /api/enrollments
    │   ├── seed/seedData.js    # Sample courses, workshops, and demo accounts
    │   ├── app.js
    │   └── server.js
    ├── tests/api.test.js       # Node test suite for API routes, auth, and schemas
    └── .env.example
```

## Local Setup

### 1. Configure Backend Environment

Copy `server/.env.example` to `server/.env` and set your MongoDB URI (local MongoDB or MongoDB Atlas) and JWT secret:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/skillnest
JWT_SECRET=replace_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies & Seed Database

```bash
cd server
npm install
npm run seed
npm run dev
```

In a second terminal, start the React frontend:

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000` (or set `VITE_API_URL` in `client/.env` for separated production deployments).

## Demo Credentials (created by `npm run seed`)

- **Admin**: `admin@skillnest.edu` / `Admin@123`
- **Student**: `student@skillnest.edu` / `Student@123`

## API Endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check |
| `POST` | `/api/auth/register` | Public | Register a student account |
| `POST` | `/api/auth/login` | Public | Authenticate & receive JWT |
| `GET` | `/api/auth/me` | Authenticated | Fetch current user profile |
| `GET` | `/api/courses` | Public | List/search/filter courses & workshops |
| `GET` | `/api/courses/:id` | Public | Get single course detail |
| `POST` | `/api/courses` | Admin | Create a course/workshop |
| `PUT` | `/api/courses/:id` | Admin | Update a course/workshop |
| `DELETE` | `/api/courses/:id` | Admin | Delete a course/workshop & its enrollments |
| `GET` | `/api/enrollments/me` | Authenticated | Get logged-in user's enrollments |
| `POST` | `/api/enrollments/:courseId` | Authenticated | Enroll in a course/workshop |
| `PATCH` | `/api/enrollments/:courseId` | Authenticated | Update enrollment progress/status |
| `DELETE` | `/api/enrollments/:courseId` | Authenticated | Unenroll from a course |
| `GET` | `/api/enrollments/stats` | Admin | Dashboard summary counts |

## Running Verification

- **Backend tests**: `cd server && npm test`
- **Frontend production build**: `cd client && npm run build`
