# CareerConnect - Job & Internship Portal

A full-stack job portal connecting students with recruiters. Built with React + Vite, Node.js + Express, and JSON file persistence.

## Quick Start

```bash
# Backend (API server on port 5000)
cd "backend"
npm install
npm run seed          # Create demo accounts
npm start

# Frontend (dev server on port 5174)
cd "frontend"
npm install
npm run dev -- --port 5174
```

Open http://localhost:5174 in your browser.

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Student | student@example.com | Demo@123 |
| Recruiter | recruiter@techcorp.com | Demo@123 |

## Project Structure

```
CareerConnect/
├── backend/                    # Node.js + Express API
│   ├── middleware/
│   │   ├── auth.js            # Password hashing (bcrypt)
│   │   ├── jwt.js             # JWT authentication & role checks
│   │   ├── store.js           # In-memory DB + JSON persistence
│   │   └── upload.js          # Multer for resume uploads (PDF/DOCX, 5MB limit)
│   ├── routes/
│   │   ├── auth.js            # POST /register, /login, GET /me
│   │   ├── jobs.js            # Full CRUD for job listings
│   │   ├── applications.js    # Apply, track status, manage applicants
│   │   └── profiles.js        # User profile endpoints
│   ├── seed/index.js          # Demo data seeding script
│   ├── data.json              # Persistent data storage
│   ├── server.js              # Express server entry point
│   └── package.json
│
└── frontend/                   # React 18 + Vite + Tailwind CSS
    ├── src/
    │   ├── components/
    │   │   └── Layout.jsx     # Header nav, footer
    │   ├── context/
    │   │   └── AuthContext.jsx # Auth state management
    │   ├── pages/
    │   │   ├── Landing.jsx       # Hero, features, CTA
    │   │   ├── Login.jsx         # User login
    │   │   ├── Register.jsx      # User registration
    │   │   ├── StudentDashboard.jsx  # Student landing
    │   │   ├── JobListings.jsx      # Browse/filter/search jobs
    │   │   ├── JobDetail.jsx        # Job view + apply form
    │   │   ├── MyApplications.jsx   # Application tracker
    │   │   ├── Profile.jsx          # Edit profile
    │   │   ├── RecruiterDashboard.jsx # Recruiter overview
    │   │   ├── PostJob.jsx          # Create new posting
    │   │   ├── ManageJobs.jsx       # Edit/close/delete jobs
    │   │   └── Applicants.jsx       # View applicant list
    │   ├── services/api.js        # API client wrapper
    │   ├── App.jsx                # Route definitions
    │   ├── main.jsx               # Entry point
    │   └── index.css              # Tailwind + custom styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── postcss.config.js
```

## Features Implemented

### Authentication & Authorization
- JWT-based authentication with bcrypt password hashing
- Role-based access control (students vs recruiters)
- Protected routes prevent cross-role access

### Student Features
- Register/login with role selection
- Browse and search jobs with filters (location, type, remote, skills, salary)
- Apply to jobs with resume upload (PDF/DOCX, max 5MB) and optional cover letter
- Track application status timeline (Applied → Under Review → Shortlisted → Interview Scheduled → Selected/Rejected)
- Prevent duplicate applications to same job
- Block applications after deadline passes

### Recruiter Features
- Register/login with company details
- Post, edit, close, and delete job listings
- View all applicants for each posting
- Download applicant resumes
- Update application status through pipeline stages

### Search & Filter
- Text search by title, company, description
- Filter by job type (internship/full-time)
- Filter by location, remote status
- Filter by required skills
- Sort by newest, salary high-to-low, salary low-to-high
- Pagination support

### Security
- Password hashing with bcryptjs
- JWT token expiration (7 days)
- File upload validation (type + size limits)
- Input sanitization via express.json()
- CORS enabled

## Database Schema (In-Memory Store)

### User
- id, name, email, passwordHash, role (student/recruiter), createdAt

### Job
- id, title, company, location, type, description, requirements, skills, salary, deadline, remote, postedBy, active, createdAt

### Application
- id, userId, jobId, resumePath, coverLetter, status (applied/under_review/shortlisted/interview_scheduled/selected/rejected), createdAt, updatedAt

## API Endpoints

### Auth
- `POST /api/auth/register` - Body: {name, email, password, role}
- `POST /api/auth/login` - Body: {email, password}
- `GET /api/auth/me` - Requires Bearer token

### Jobs
- `GET /api/jobs` - Query params: search, type, location, remote, skills, sort, page, limit
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Requires recruiter role
- `PUT /api/jobs/:id` - Requires recruiter role + ownership
- `DELETE /api/jobs/:id` - Requires recruiter role + ownership

### Applications
- `POST /api/applications` - Requires student role, multipart/form-data for resume
- `GET /api/applications/my` - Requires student role
- `GET /api/applications/job/:jobId` - Requires recruiter role
- `PATCH /api/applications/:id/status` - Requires recruiter role

### Profiles
- `GET /api/profiles/me` - Requires auth

## Design System

Based on professional SaaS patterns:
- **Primary**: #0369A1 (Professional Blue)
- **Secondary**: #0EA5E9 (Sky Blue)
- **Accent**: #16A34A (Success Green)
- **Typography**: Open Sans body, Poppins headings
- **Style**: Flat design, clean lines, minimal shadows

## Notes

- Data persists in `backend/data.json` between restarts
- Files uploaded as resumes are stored in `backend/uploads/resumes/`
- The frontend dev server runs on port 5174 (to avoid conflicts)
- Backend API runs on port 5000
