# SkillNest Deployment & Submission Guide

## 1. WordPress Marketing Site on Hostinger

1. Log in to **Hostinger hPanel** → **Websites** → **Auto Installer** (or **WordPress**) and install WordPress on your domain/subdomain.
2. In your WordPress Admin (`wp-admin`), go to **Appearance → Themes → Add New → Upload Theme**.
3. Upload `wordpress-theme/skillnest-wp.zip` and click **Activate**.
   - On activation, [functions.php](wordpress-theme/skillnest-wp/functions.php) (`skillnest_wp_auto_provision_pages`) automatically creates **Home**, **About**, **Courses**, and **Contact**, sets **Home** as the static front page, and assigns the **SkillNest Primary** navigation menu.
4. Go to **Appearance → Customize → SkillNest App Integration** and paste your deployed MERN frontend URL (e.g., `https://skillnest-app.vercel.app`) so all **Open Student App** / **Enroll** buttons link directly to the live React app.

---

## 2. MERN Stack Deployment

### A. MongoDB Atlas (Database)
1. Create a free M0 cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for Render/Railway).
3. Copy your connection string (`mongodb+srv://...`).

### B. Express Backend (Render / Railway)
1. Push this repository to GitHub.
2. Create a new **Web Service** on Render pointing to the `server` root directory:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. Set Environment Variables:
   - `MONGODB_URI` = your Atlas connection string
   - `JWT_SECRET` = a strong random 32+ char string
   - `JWT_EXPIRES_IN` = `7d`
   - `CLIENT_URL` = your deployed React URL (e.g., `https://skillnest-app.vercel.app`)
4. Run `npm run seed` once via the Render shell (or locally with your Atlas `MONGODB_URI`) to create the sample courses and demo accounts.

### C. React Frontend (Vercel / Netlify)
1. Import the same GitHub repository in Vercel and set **Root Directory** to `client`.
2. **Build Command**: `npm run build` · **Output Directory**: `dist`.
3. Set Environment Variable:
   - `VITE_API_URL` = `https://<your-render-backend>.onrender.com/api`
4. Deploy and verify `/courses`, `/login`, `/dashboard`, and `/admin`.

---

## 3. Assignment Submission Checklist

- **WordPress Live URL (Hostinger)**: `https://...`
- **MERN Frontend Live URL**: `https://...`
- **MERN Backend API URL**: `https://.../api/health`
- **GitHub Repository URL**: `https://github.com/navaneetcs27-debug/skillnest-platform`
- **Demo Admin Credentials**: `admin@skillnest.edu` / `Admin@123`
- **Demo Student Credentials**: `student@skillnest.edu` / `Student@123`
- **PDF Submission (max 10 pages)**: Print [submission/submission-deck.html](submission/submission-deck.html) and [design/wireframes.html](design/wireframes.html) to PDF (or combine them into one PDF <= 10 pages).
- **Short Video (1–3 mins max)**: Follow [submission/video-script.md](submission/video-script.md).
