import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createApp } from '../src/app.js';
import { User } from '../src/models/User.js';
import { Course } from '../src/models/Course.js';
import { Enrollment } from '../src/models/Enrollment.js';

process.env.JWT_SECRET = 'test_jwt_secret_skillnest_12345';

async function startTestServer() {
  const app = createApp();
  return new Promise((resolve) => {
    const server = app.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

test('GET /api/health returns 200 and service status', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.success, true);
    assert.equal(data.service, 'skillnest-api');
  } finally {
    server.close();
  }
});

test('Unknown API route returns 404 JSON error', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/does-not-exist`);
    const data = await res.json();
    assert.equal(res.status, 404);
    assert.equal(data.success, false);
  } finally {
    server.close();
  }
});

test('Protected routes reject missing or invalid Bearer tokens with 401', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const noTokenRes = await fetch(`${baseUrl}/api/auth/me`);
    assert.equal(noTokenRes.status, 401);

    const badTokenRes = await fetch(`${baseUrl}/api/enrollments/me`, {
      headers: { Authorization: 'Bearer invalid.jwt.token' },
    });
    assert.equal(badTokenRes.status, 401);
  } finally {
    server.close();
  }
});

test('Student JWT cannot access admin-only course creation (403)', async () => {
  const { server, baseUrl } = await startTestServer();
  const originalFindById = User.findById;

  try {
    const fakeStudent = new User({
      name: 'Test Student',
      email: 'student.test@skillnest.edu',
      passwordHash: await bcrypt.hash('Password123', 10),
      role: 'student',
    });

    User.findById = async (id) => (id === fakeStudent._id.toString() ? fakeStudent : null);

    const token = jwt.sign(
      { sub: fakeStudent._id.toString(), role: 'student' },
      process.env.JWT_SECRET
    );

    const res = await fetch(`${baseUrl}/api/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: 'Unauthorized Course',
        description: 'Should be blocked',
        category: 'Web Development',
        duration: '2 Weeks',
        instructor: 'Tester',
      }),
    });

    const data = await res.json();
    assert.equal(res.status, 403);
    assert.equal(data.success, false);
  } finally {
    User.findById = originalFindById;
    server.close();
  }
});

test('User, Course, and Enrollment Mongoose schemas validate constraints', async () => {
  const invalidCourse = new Course({ title: 'Missing fields' });
  const courseErr = invalidCourse.validateSync();
  assert.ok(courseErr.errors.description);
  assert.ok(courseErr.errors.category);
  assert.ok(courseErr.errors.duration);
  assert.ok(courseErr.errors.instructor);

  const validCourse = new Course({
    title: 'UI Prototyping',
    description: 'Learn rapid prototyping',
    category: 'Design & UI/UX',
    type: 'workshop',
    level: 'Beginner',
    duration: '3 Hours',
    instructor: 'Ananya Rao',
    price: 499,
    seats: 30,
  });
  assert.equal(validCourse.validateSync(), undefined);

  const invalidEnrollment = new Enrollment({ progress: 150 });
  const enrollErr = invalidEnrollment.validateSync();
  assert.ok(enrollErr.errors.user);
  assert.ok(enrollErr.errors.course);
  assert.ok(enrollErr.errors.progress);

  const user = new User({
    name: 'Diya',
    email: 'diya@skillnest.edu',
    passwordHash: await bcrypt.hash('Secret123', 10),
    role: 'student',
  });
  assert.equal(await user.comparePassword('Secret123'), true);
  assert.equal(await user.comparePassword('WrongPass'), false);
  const pub = user.toPublicJSON();
  assert.equal(pub.passwordHash, undefined);
  assert.equal(pub.email, 'diya@skillnest.edu');
});
