# SkillNest — 2-Minute Video Walkthrough Script (1–3 Mins Max)

> **Target length**: ~2 minutes 10 seconds · **Format**: Screen recording (Loom / OBS) showing wireframes, WordPress site, and live MERN app.

### 0:00 – 0:20 | Intro & Problem
"Hi, I'm [Your Name], and this is my submission for the SkillNest Mini Product Platform Challenge. SkillNest helps college students discover practical short courses and live weekend workshops without committing to long programs."

### 0:20 – 0:45 | Part 1: UI/UX Wireframes
*(Show `design/wireframes.html`)*
"Before writing code, I mapped out five core screens: the landing page with an open-enrollment schedule board, login and registration, a filterable course catalog, a course detail page with a sticky enrollment panel, and role-based student and admin dashboards."

### 0:45 – 1:10 | Part 2: WordPress Marketing Site (Hostinger)
*(Show your live Hostinger WordPress site)*
"For the marketing site on Hostinger, I built a custom lightweight WordPress theme with Home, About, Courses, and Contact pages. Each course CTA links directly into the MERN web application."

### 1:10 – 2:05 | Part 3: MERN Web App Demo
*(Show live MERN frontend: `/` → `/courses` → `/courses/:id` → `/dashboard` → `/admin`)*
"In the MERN app—built with React, Express, Node.js, and MongoDB—I'll log in as a student first. On the catalog page, we can filter by category, format, or level. Opening a workshop shows the syllabus, seat capacity, and a one-click Enroll button. Enrolling updates the seat count atomically and adds the course to the student dashboard, where I can track progress or leave a course.

Next, logging in with the admin account unlocks the Admin Dashboard, where I can view platform stats and create, edit, or delete courses and workshops directly in MongoDB."

### 2:05 – 2:20 | Wrap-up
"All code, API tests, wireframes, and the WordPress theme are organized in the GitHub repository, and live URLs plus test credentials are included in the PDF. Thanks for watching!"
