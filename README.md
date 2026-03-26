# JobConnect Frontend

A modern, responsive job portal web application built with **React 19** and **Vite**. JobConnect Frontend provides a clean, user-friendly interface for job seekers and employers, connecting seamlessly to the [JobConnect Backend API](https://github.com/poojavijayakumar95-pixel/jobconnect-backend).

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix UI) |
| Icons | Lucide React |
| Routing | React Router DOM v7 |
| HTTP Client | Axios |
| Auth Tokens | jwt-decode |
| Font | Geist Variable |
| Deployment | Netlify |

---

## Features

- **User Authentication** – Login and registration flows with JWT token handling
- **OTP Verification** – Phone number verification UI integrated with backend
- **Role-Based Views** – Separate dashboards and flows for job seekers and employers
- **Job Listings** – Browse and search available job postings
- **Job Applications** – Apply to jobs and track application status
- **Employer Dashboard** – Post and manage job listings
- **Protected Routes** – Client-side route guards using JWT decode
- **Responsive Design** – Mobile-friendly layout with Tailwind CSS
- **Accessible Components** – Built on Radix UI primitives via shadcn/ui

---

## Prerequisites

- Node.js 18+
- npm 9+ (or yarn / pnpm)
- The [JobConnect Backend](https://github.com/poojavijayakumar95-pixel/jobconnect-backend) running locally or deployed

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/poojavijayakumar95-pixel/jobconnect-frontend.git
cd jobconnect-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file at the root of the project:

```env
VITE_API_BASE_URL=http://localhost:8080
```

> Update the URL to point to your deployed backend if not running locally.

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at **`http://localhost:5173`** by default.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with HMR |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Project Structure

```
jobconnect-frontend/
├── public/               # Static assets
├── src/
│   ├── components/
│   │   └── ui/           # shadcn/ui reusable components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions (e.g., cn helper)
│   ├── pages/            # Page-level components / route views
│   ├── services/         # Axios API service calls
│   ├── index.css         # Tailwind base styles & CSS variables
│   └── main.jsx          # App entry point
├── components.json       # shadcn/ui configuration
├── vite.config.js        # Vite configuration
├── netlify.toml          # Netlify deployment config
├── package.json
└── README.md
```

---

## Deployment (Netlify)

This project includes a `netlify.toml` for seamless Netlify deployment with SPA redirect support.

To deploy manually:

```bash
npm run build
```

Then drag and drop the `dist/` folder into [Netlify Drop](https://app.netlify.com/drop), or connect the GitHub repo for automatic deployments.

The `netlify.toml` already handles SPA routing — all routes redirect to `index.html` so React Router works correctly on page refresh.

---

## Connecting to the Backend

Make sure the [JobConnect Backend](https://github.com/poojavijayakumar95-pixel/jobconnect-backend) is running and your `VITE_API_BASE_URL` is set correctly.

The backend runs on `http://localhost:8080` by default and exposes:

- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- Health check: `http://localhost:8080/actuator/health`

---

## Dependencies Overview

| Package | Purpose |
|---|---|
| `react` / `react-dom` | Core UI framework |
| `react-router-dom` | Client-side routing |
| `axios` | HTTP requests to backend API |
| `jwt-decode` | Decode JWT tokens on the client |
| `radix-ui` / `shadcn` | Accessible, composable UI primitives |
| `lucide-react` | Icon library |
| `tailwindcss` | Utility-first CSS framework |
| `tailwind-merge` | Merge Tailwind class names safely |
| `class-variance-authority` | Component variant management |
| `@fontsource-variable/geist` | Geist variable font |
| `tw-animate-css` | Animation utilities for Tailwind |

---

## Author

**Pooja Vijayakumar**  
GitHub: [@poojavijayakumar95-pixel](https://github.com/poojavijayakumar95-pixel)