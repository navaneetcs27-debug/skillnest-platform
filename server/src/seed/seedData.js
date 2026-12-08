import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { Course } from '../models/Course.js';
import { Enrollment } from '../models/Enrollment.js';

const SAMPLE_COURSES = [
  {
    title: 'UI/UX Prototyping Sprint with Figma',
    subtitle: 'Go from rough wireframes to clickable mobile & web prototypes in one weekend.',
    description:
      'A hands-on live workshop designed for aspiring product designers and frontend developers. Learn component architecture, auto-layout workflows, interactive prototyping, and usability testing heuristics using real startup briefs.',
    category: 'Design & UI/UX',
    type: 'workshop',
    level: 'Beginner',
    duration: '4 Hours Live',
    schedule: 'Sat, 11:00 AM IST',
    instructor: 'Ananya Rao',
    instructorRole: 'Lead Product Designer',
    price: 499,
    seats: 35,
    enrolledCount: 18,
    isFeatured: true,
    highlights: [
      'Wireframe 5 core product screens from scratch',
      'Master Figma Auto Layout & reusable design tokens',
      'Build interactive flows ready for developer handoff',
    ],
    syllabus: [
      {
        moduleLabel: 'Session 1',
        title: 'User Flows & Low-Fidelity Wireframing',
        summary: 'Mapping user journeys and sketching clear layout hierarchies.',
      },
      {
        moduleLabel: 'Session 2',
        title: 'Component Systems & Interactive Prototypes',
        summary: 'Turning wireframes into responsive, clickable UI mockups.',
      },
    ],
  },
  {
    title: 'MERN Stack Launchpad: Build & Deploy',
    subtitle: 'Build production-ready REST APIs, JWT auth, and React dashboards from scratch.',
    description:
      'Master the complete JavaScript full-stack workflow across MongoDB, Express, React, and Node.js. You will architect clean Mongoose schemas, implement role-based JWT authentication, and ship your app to production.',
    category: 'Web Development',
    type: 'course',
    level: 'Intermediate',
    duration: '3 Weeks',
    schedule: 'Self-paced + Weekly Office Hours',
    instructor: 'Rohan Kulkarni',
    instructorRole: 'Staff Full-Stack Engineer',
    price: 1299,
    seats: 60,
    enrolledCount: 41,
    isFeatured: true,
    highlights: [
      'Design normalized MongoDB & Mongoose data models',
      'Secure endpoints with JWT and role-based access control',
      'Deploy React + Express apps cleanly with environment configs',
    ],
    syllabus: [
      {
        moduleLabel: 'Week 1',
        title: 'Express Architecture & MongoDB Modeling',
        summary: 'Controllers, middleware, validation, and Mongoose schemas.',
      },
      {
        moduleLabel: 'Week 2',
        title: 'JWT Authentication & Protected Routes',
        summary: 'Password hashing, bearer tokens, and admin permissions.',
      },
      {
        moduleLabel: 'Week 3',
        title: 'React Dashboard & Production Deployment',
        summary: 'State management, CRUD interfaces, and cloud hosting.',
      },
    ],
  },
  {
    title: 'Prompt Engineering & AI Workflows',
    subtitle: 'Automate research, writing, and coding tasks with structured AI prompts.',
    description:
      'Stop getting generic AI responses. Learn systematic prompting patterns, structured JSON outputs, evaluation rubrics, and practical workflow automation for students and early-career builders.',
    category: 'Data & AI',
    type: 'workshop',
    level: 'Beginner',
    duration: '2.5 Hours Live',
    schedule: 'Sun, 5:00 PM IST',
    instructor: 'Kabir Verma',
    instructorRole: 'Applied AI Specialist',
    price: 0,
    seats: 80,
    enrolledCount: 54,
    isFeatured: true,
    highlights: [
      'Structured prompting frameworks for reliable outputs',
      'Practical study, coding, and debugging assistants',
      'Hands-on prompt evaluation checklist',
    ],
    syllabus: [
      {
        moduleLabel: 'Part 1',
        title: 'Anatomy of High-Signal Prompts',
        summary: 'Role framing, constraints, examples, and verification loops.',
      },
      {
        moduleLabel: 'Part 2',
        title: 'Building Daily Productivity Workflows',
        summary: 'Combining docs, code, and structured data extraction.',
      },
    ],
  },
  {
    title: 'React & Modern CSS Architecture',
    subtitle: 'Craft fast, accessible, responsive interfaces with clean component patterns.',
    description:
      'Level up your frontend craftsmanship. Explore composition patterns, custom hooks, accessible forms, responsive CSS grids, and performance tuning without bloated dependencies.',
    category: 'Web Development',
    type: 'course',
    level: 'Intermediate',
    duration: '2 Weeks',
    schedule: 'Self-paced',
    instructor: 'Meera Nair',
    instructorRole: 'Frontend Architect',
    price: 899,
    seats: 50,
    enrolledCount: 27,
    isFeatured: false,
    highlights: [
      'Reusable component APIs and custom React hooks',
      'Mobile-first responsive layouts with CSS Grid & Flexbox',
      'Clean state management for dashboards and forms',
    ],
    syllabus: [
      {
        moduleLabel: 'Module 1',
        title: 'Thinking in Reusable Components',
        summary: 'Props design, composition, and separating data from UI.',
      },
      {
        moduleLabel: 'Module 2',
        title: 'Responsive Dashboards & Accessibility',
        summary: 'Keyboard navigation, contrast, and adaptive layouts.',
      },
    ],
  },
  {
    title: 'SQL & Data Analytics Fundamentals',
    subtitle: 'Query real datasets, write joins & aggregations, and uncover business insights.',
    description:
      'A crisp, practical short course for students preparing for analyst and product roles. Work through realistic e-commerce and SaaS datasets to answer real business questions with SQL.',
    category: 'Data & AI',
    type: 'course',
    level: 'Beginner',
    duration: '2 Weeks',
    schedule: 'Self-paced',
    instructor: 'Siddharth Joshi',
    instructorRole: 'Senior Data Analyst',
    price: 799,
    seats: 45,
    enrolledCount: 22,
    isFeatured: false,
    highlights: [
      'Master SELECT, JOINs, CTEs, and window functions',
      'Analyze funnel conversion and retention metrics',
      'Includes 25 practice challenges with solutions',
    ],
    syllabus: [
      {
        moduleLabel: 'Week 1',
        title: 'Core Queries, Filtering & Aggregations',
        summary: 'GROUP BY, HAVING, and multi-table joins.',
      },
      {
        moduleLabel: 'Week 2',
        title: 'Cohort Analysis & Reporting',
        summary: 'CTEs, window functions, and dashboard-ready queries.',
      },
    ],
  },
  {
    title: 'Product Discovery & User Interviews',
    subtitle: 'Validate startup ideas before writing a single line of production code.',
    description:
      'Learn how product managers uncover real user pain points, run unbiased customer interviews, synthesize feedback into prioritized roadmaps, and define measurable MVPs.',
    category: 'Product & Growth',
    type: 'course',
    level: 'Beginner',
    duration: '10 Days',
    schedule: 'Tue & Thu, 7:30 PM IST',
    instructor: 'Neha Kapoor',
    instructorRole: 'Product Manager',
    price: 699,
    seats: 30,
    enrolledCount: 15,
    isFeatured: false,
    highlights: [
      'Write non-leading user interview scripts',
      'Turn qualitative notes into clear feature specs',
      'Prioritize MVP scope with impact-effort matrices',
    ],
    syllabus: [
      {
        moduleLabel: 'Module 1',
        title: 'Problem Framing & Interview Guides',
        summary: 'Avoiding bias and asking about past behavior.',
      },
      {
        moduleLabel: 'Module 2',
        title: 'Synthesis & MVP Definition',
        summary: 'Mapping opportunities and defining success metrics.',
      },
    ],
  },
  {
    title: 'Git, GitHub & Open Source Readiness',
    subtitle: 'Confidence with branches, pull requests, merge conflicts, and clean READMEs.',
    description:
      'A focused evening workshop covering everyday Git workflows that teams expect in internships and engineering roles. Stop fearing rebases and merge conflicts.',
    category: 'Career Skills',
    type: 'workshop',
    level: 'Beginner',
    duration: '90 Mins Live',
    schedule: 'Fri, 8:00 PM IST',
    instructor: 'Vikram Desai',
    instructorRole: 'Engineering Manager',
    price: 0,
    seats: 100,
    enrolledCount: 68,
    isFeatured: true,
    highlights: [
      'Clean branching, commits, and PR reviews',
      'Resolving merge conflicts step-by-step',
      'Structuring standout portfolio repositories',
    ],
    syllabus: [
      {
        moduleLabel: 'Part 1',
        title: 'Feature Branches & Pull Requests',
        summary: 'Collaborative Git workflow from issue to merge.',
      },
      {
        moduleLabel: 'Part 2',
        title: 'Conflict Resolution & Repo Polish',
        summary: 'Fixing detached HEADs, conflicts, and writing clear docs.',
      },
    ],
  },
  {
    title: 'Design Systems & Accessibility Clinic',
    subtitle: 'Scale UI consistency across teams with tokens, WCAG contrast, and audits.',
    description:
      'An advanced short course bridging design and engineering. Audit real web apps for accessibility barriers, structure semantic tokens, and document components teams actually adopt.',
    category: 'Design & UI/UX',
    type: 'course',
    level: 'Advanced',
    duration: '3 Weeks',
    schedule: 'Self-paced + Critique',
    instructor: 'Ananya Rao',
    instructorRole: 'Lead Product Designer',
    price: 1499,
    seats: 25,
    enrolledCount: 11,
    isFeatured: false,
    highlights: [
      'Tokenize color, spacing, and typography scales',
      'Run WCAG AA keyboard & screen-reader audits',
      'Build living component documentation',
    ],
    syllabus: [
      {
        moduleLabel: 'Week 1',
        title: 'Design Tokens & Scale Architecture',
        summary: 'Semantic naming and multi-surface theming.',
      },
      {
        moduleLabel: 'Week 2',
        title: 'Accessibility Audits & ARIA Patterns',
        summary: 'Focus management, modals, and contrast checks.',
      },
    ],
  },
];

async function seed() {
  try {
    await connectDB();
    console.log('Connected to MongoDB. Seeding SkillNest data...');

    const adminPasswordHash = await bcrypt.hash('Admin@123', 10);
    const studentPasswordHash = await bcrypt.hash('Student@123', 10);

    const admin = await User.findOneAndUpdate(
      { email: 'admin@skillnest.edu' },
      {
        name: 'Aarav Mehta',
        email: 'admin@skillnest.edu',
        passwordHash: adminPasswordHash,
        role: 'admin',
        bio: 'Platform Administrator & Curriculum Lead at SkillNest.',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const student = await User.findOneAndUpdate(
      { email: 'student@skillnest.edu' },
      {
        name: 'Diya Sharma',
        email: 'student@skillnest.edu',
        passwordHash: studentPasswordHash,
        role: 'student',
        bio: 'Computer Science undergrad exploring UI/UX and full-stack development.',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const shouldResetCourses = process.argv.includes('--reset');
    if (shouldResetCourses) {
      await Enrollment.deleteMany({});
      await Course.deleteMany({});
    }

    let courseCount = await Course.countDocuments();
    if (courseCount === 0) {
      const createdCourses = await Course.insertMany(
        SAMPLE_COURSES.map((course) => ({
          ...course,
          createdBy: admin._id,
        }))
      );
      courseCount = createdCourses.length;

      // Give the demo student 2 starter enrollments for immediate dashboard preview
      await Enrollment.insertMany([
        {
          user: student._id,
          course: createdCourses[0]._id,
          status: 'enrolled',
          progress: 45,
        },
        {
          user: student._id,
          course: createdCourses[2]._id,
          status: 'completed',
          progress: 100,
        },
      ]);
      console.log(`Inserted ${courseCount} courses/workshops and 2 sample enrollments.`);
    } else {
      console.log(`Skipped course seeding (${courseCount} courses already exist). Run with --reset to recreate.`);
    }

    console.log('Seed complete!');
    console.log('Admin login:   admin@skillnest.edu / Admin@123');
    console.log('Student login: student@skillnest.edu / Student@123');
  } catch (err) {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
