# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Complaint Management System - Frontend

## Overview
React-based frontend for the Complaint Management System with authentication, complaint tracking, and notification features.

## Tech Stack
- React 18
- React Router v6
- Axios for API calls
- Tailwind CSS for styling
- Lucide React for icons
- Date-fns for date formatting

## Project Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/           # Login, Register, ProtectedRoute
│   │   ├── user/           # User dashboard, complaints
│   │   └── common/         # Reusable components
│   ├── services/           # API service layer
│   ├── context/            # React context providers
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Helper functions
│   └── styles/             # CSS files
├── public/
└── package.json
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your backend URL
```

### 3. Run Development Server
```bash
npm run dev
```

The app will run on http://localhost:5173

### 4. Build for Production
```bash
npm run build
```

## API Integration

All backend APIs are integrated through service files:

- **POST /register** → `authService.register()`
- **POST /login** → `authService.login()`
- **GET /user/details** → `userService.getUserDetails()`
- **POST /complaints** → `complaintService.createComplaint()`
- **PATCH /complaints/:id/status** → `complaintService.updateComplaintStatus()`
- **GET /complaints/:id/metrics** → `complaintService.getComplaintMetrics()`

## Features

### Authentication
- User registration with validation
- Login with JWT token storage
- Protected routes
- Auto logout on token expiration

### Complaint Management
- Create complaints (Live Demo, Technical Issue, Billing, Feedback)
- View all complaints with status badges
- View complaint metrics (time tracking)
- Type-specific form validations

### Notifications
- Real-time notification count
- Notification list with read/unread status
- Mark as read functionality

### User Profile
- View user details
- Onboarding stage tracking
- Complaint count display

## Environment Variables

```
VITE_API_BASE_URL=http://localhost:3000/api
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code

## Component Overview

### Services Layer
- **api.js** - Axios configuration with interceptors
- **authService.js** - Authentication APIs
- **userService.js** - User profile APIs
- **complaintService.js** - Complaint CRUD APIs
- **notificationService.js** - Notification APIs

### Context Providers
- **AuthContext** - Global auth state
- **NotificationContext** - Global notifications

### Custom Hooks
- **useAuth** - Access auth context
- **useNotifications** - Access notifications
- **useComplaints** - Complaint operations

## Styling
Using Tailwind CSS utility classes for responsive design.

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)