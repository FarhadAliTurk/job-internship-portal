# Job Portal / Internship Finder

A professional, responsive Job Portal application built with React, TypeScript, and Tailwind CSS. This project features a complete job application flow, authentication, and an admin dashboard, all powered by a mock backend using LocalStorage.

## Features

- **Authentication**: 
  - Login & Register (Candidate & Admin roles)
  - Protected Routes
  - Session persistence
- **Job Search**: 
  - Filter by Category, Location, and Job Type
  - Text search for titles/companies
  - Responsive Grid layout
- **Job Details**: 
  - Full job description
  - Apply & Save functionality
  - Related jobs recommendation
- **Dashboard**:
  - **Candidate**: View Applied and Saved jobs
  - **Admin**: Manage jobs (List, Add, Delete)
- **Profile**: 
  - Edit user details (Name, Title, Bio)

## Tech Stack

- **Frontend**: React (Vite), TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (v6)
- **State Management**: Context API
- **Icons**: Lucide React
- **Data Persistence**: LocalStorage (No backend required)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Mock Credentials

To test the different roles, use the following default credentials (or register a new account):

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@example.com` | `admin123` |
| **Candidate** | `user@example.com` | `password123` |

## Project Structure

```
src/
├── components/   # Reusable UI components (Navbar, Footer)
├── context/      # Global state (Auth, Jobs)
├── data/         # Mock data and TypeScript interfaces
├── layouts/      # Page layouts and Route wrappers
├── pages/        # Main page views
└── utils/        # Helper functions (LocalStorage)
```

## LocalStorage

Data is persisted in your browser's LocalStorage under the following keys:
- `job_portal_users`: Registered users
- `job_portal_jobs`: Available job listings
- `job_portal_applications`: User application records
- `job_portal_saved_jobs`: User saved jobs
