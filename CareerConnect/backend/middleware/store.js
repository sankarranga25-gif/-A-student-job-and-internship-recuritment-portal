import { hashPassword, comparePassword } from './auth.js';

let store = { users: [], jobs: [], applications: [] };
const DATA_FILE = new URL('../data.json', import.meta.url);

export async function loadStore() {
  try {
    const raw = await import(DATA_FILE).then(() => '');
  } catch {}
  try {
    const fs = (await import('fs/promises')).default;
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    store = JSON.parse(raw);
  } catch {
    // fresh start
  }
}

async function saveStore() {
  const fs = (await import('fs/promises')).default;
  await fs.writeFile(DATA_FILE, JSON.stringify(store, null, 2));
}

export function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// --- Users ---
export const getUsers = () => store.users.map(({ passwordHash, ...u }) => u);
export const getUserById = (id) => store.users.find((u) => u.id === id);
export const getUserByEmail = (email) => store.users.find((u) => u.email === email);

export async function createUser({ name, email, password, role }) {
  if (store.users.find((u) => u.email === email)) throw new Error('Email already exists');
  const passwordHash = await hashPassword(password);
  const user = { id: genId(), name, email, passwordHash, role, createdAt: new Date().toISOString() };
  store.users.push(user);
  await saveStore();
  const { passwordHash: _, ...publicUser } = user;
  return publicUser;
}

export async function authenticateUser(email, password) {
  const user = store.users.find((u) => u.email === email);
  if (!user) return null;
  const match = await comparePassword(password, user.passwordHash);
  if (!match) return null;
  const { passwordHash, ...publicUser } = user;
  return publicUser;
}

// --- Jobs ---
export const getJobs = () => store.jobs;
export const getJobById = (id) => store.jobs.find((j) => j.id === id);

export function addJob(job) {
  job.id = genId();
  job.createdAt = new Date().toISOString();
  store.jobs.push(job);
  saveStore();
  return job;
}

export function updateJob(id, updates) {
  const idx = store.jobs.findIndex((j) => j.id === id);
  if (idx === -1) return null;
  store.jobs[idx] = { ...store.jobs[idx], ...updates };
  saveStore();
  return store.jobs[idx];
}

export function deleteJob(id) {
  const idx = store.jobs.findIndex((j) => j.id === id);
  if (idx === -1) return false;
  store.jobs.splice(idx, 1);
  store.applications = store.applications.filter((a) => a.jobId !== id);
  saveStore();
  return true;
}

// --- Applications ---
export const getApplications = () => store.applications;
export const getApplicationByUserJob = (userId, jobId) =>
  store.applications.find((a) => a.userId === userId && a.aId === jobId);

export function addApplication(app) {
  app.id = genId();
  app.createdAt = new Date().toISOString();
  store.applications.push(app);
  saveStore();
  return app;
}

export function updateApplicationStatus(id, status) {
  const idx = store.applications.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  store.applications[idx].status = status;
  store.applications[idx].updatedAt = new Date().toISOString();
  saveStore();
  return store.applications[idx];
}
