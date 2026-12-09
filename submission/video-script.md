# SkillNest — 2-Minute Video Walkthrough Script (1–3 Mins Max)

> **Before hitting Record**: Open these 3 tabs in Edge so everything loads instantly:
> 1. `design/wireframes.html` (or `submission/SkillNest-Assignment-Submission.pdf`)
> 2. `https://skillnestnavaneet.infinityfreeapp.com/` (WordPress site)
> 3. `https://skillnest-platform-eight.vercel.app/` (MERN app — refresh once 30s before recording so Render wakes up)

---

### 0:00 – 0:20 | Intro & Objective
*(Show Tab 1 — Wireframes / PDF)*
> "Hi, I'm Navaneet, and this is my submission for the SkillNest Mini Product Platform Challenge. SkillNest is a web platform that helps students discover short, practical courses and live weekend workshops."

### 0:20 – 0:45 | Part 1: UI/UX Wireframes
*(Scroll briefly through the 5 wireframes in `design/wireframes.html`)*
> "Before development, I designed wireframes for five core screens: the Landing Page with an open-enrollment schedule board, Login and Registration, a multi-filter Course Listing page, a Course Detail page with a sticky enrollment panel, and role-based Student and Admin dashboards."

### 0:45 – 1:10 | Part 2: WordPress Marketing Website
*(Switch to Tab 2: `https://skillnestnavaneet.infinityfreeapp.com/` — click Home → About → Courses → Contact)*
> "Next is the WordPress marketing website. I built a custom lightweight WordPress theme with dedicated templates for Home, About, Courses, and Contact. Every action button—like Open Student App and View & Enroll—links directly to the live MERN application."

### 1:10 – 2:15 | Part 3: Live MERN Web Application
*(Switch to Tab 3: `https://skillnest-platform-eight.vercel.app/`)*
> "Here is the live MERN application—React on Vercel, Node and Express on Render, and MongoDB Atlas."

1. *(Click **Courses & Workshops**, type/select a filter like `Design & UI/UX`)*
   > "On the catalog page, courses load live from MongoDB with search, category, format, and level filters."
2. *(Click **Log in** → click **Student Account** quick-fill button → **Sign In**)*
   > "Authentication uses JWT and bcrypt. I'll sign in with the student account."
3. *(Open any course → click **Enroll Now** → go to **My Dashboard** → click **+25% Progress**)*
   > "Opening a course shows the syllabus and remaining seats. Clicking Enroll updates seat availability atomically and adds the course to the Student Dashboard, where students can track progress or leave a course."
4. *(Click **Log out** → **Log in** → click **Admin Account** → **Sign In** → show `/admin` table & click **+ New Course / Workshop** or **Edit**)*
   > "Signing in as Admin unlocks the Admin Dashboard, showing platform metrics and full Create, Read, Update, and Delete controls for courses and workshops."

### 2:15 – 2:30 | Wrap-up
*(Show GitHub repo `https://github.com/navaneetcs27-debug/skillnest-platform` or PDF Cover Page)*
> "All source code, API tests, wireframes, and the custom WordPress theme are available in the GitHub repository, and all live links and test credentials are included in the submission PDF. Thank you!"
