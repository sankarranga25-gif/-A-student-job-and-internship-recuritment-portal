import 'dotenv/config';
import { loadStore } from '../middleware/store.js';
import { hashPassword } from '../middleware/auth.js';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

const DEMO_PASSWORD = 'Demo@123';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, '../data.json');

async function seed() {
  // Clear existing data for clean seed
  await fs.writeFile(DATA_FILE, JSON.stringify({ users: [], jobs: [], applications: [] }, null, 2));
  
  await loadStore();
  
  const { createUser } = await import('../middleware/store.js');
  
  // Create demo students
  await createUser({ name: 'Alice Johnson', email: 'student@example.com', password: DEMO_PASSWORD, role: 'student' });
  await createUser({ name: 'Bob Smith', email: 'bob.student@example.com', password: DEMO_PASSWORD, role: 'student' });

  // Create demo recruiter
  await createUser({ name: 'TechCorp Recruiter', email: 'recruiter@techcorp.com', password: DEMO_PASSWORD, role: 'recruiter' });

  console.log('Database seeded successfully!');
  console.log('\nDemo Accounts:');
  console.log(`Student: student@example.com / ${DEMO_PASSWORD}`);
  console.log(`Recruiter: recruiter@techcorp.com / ${DEMO_PASSWORD}`);
}

seed().catch(console.error);
