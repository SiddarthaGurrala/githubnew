# **Movie Booking System – Frontend Architecture**

We will follow a modular, reusable frontend architecture that integrates with our Spring Boot REST APIs and JWT authentication.

## **1. Frontend technology stack**

| Technology       | Purpose                              |
| ---------------- | ------------------------------------ |
| React.js         | Build user interfaces                |
| TypeScript       | Type safety                          |
| Vite             | Project setup and development server |
| Tailwind CSS     | Styling and responsive design        |
| Lucide React     | Icons                                |
| React Router DOM | Navigation and protected routes      |
| Axios            | Backend API communication            |
| React Hook Form  | Form management                      |
| Zod              | Form validation                      |
| Context API      | Authentication state management      |
| React Hot Toast  | Success and error notifications      |

## **2. Create frontend project**

Open the VS Code terminal:

```
npm create vite@latest frontend -- --template react-ts

cd frontend

npm install
```

### **Install required dependencies**

```
npm install axios react-router-dom lucide-react
```

```
npm install react-hook-form zod @hookform/resolvers
```

```
npm install tailwindcss @tailwindcss/vite react-hot-toast
```

## **3. Complete frontend folder structure**

```
frontend/
├── public/
├── src/
│   ├── api/
│   │   └── axiosInstance.ts
│   │
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Loader.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── movie/
│   │   │   ├── MovieCard.tsx
│   │   │   └── MovieList.tsx
│   │   └── booking/
│   │       ├── SeatLayout.tsx
│   │       └── BookingSummary.tsx
│   │
│   ├── context/
│   │   └── AuthContext.tsx
│   │
│   ├── hooks/
│   │   └── useAuth.ts
│   │
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── MoviesPage.tsx
│   │   ├── MovieDetailsPage.tsx
│   │   ├── ShowSelectionPage.tsx
│   │   ├── SeatSelectionPage.tsx
│   │   ├── BookingConfirmationPage.tsx
│   │   ├── MyBookingsPage.tsx
│   │   └── admin/
│   │       ├── AdminDashboard.tsx
│   │       ├── ManageMovies.tsx
│   │       ├── ManageTheatres.tsx
│   │       └── ManageShows.tsx
│   │
│   ├── routes/
│   │   ├── AppRoutes.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── AdminRoute.tsx
│   │
│   ├── schemas/
│   │   ├── loginSchema.ts
│   │   └── registerSchema.ts
│   │
│   ├── services/
│   │   ├── authService.ts
│   │   ├── movieService.ts
│   │   ├── theatreService.ts
│   │   ├── showService.ts
│   │   └── bookingService.ts
│   │
│   ├── types/
│   │   ├── auth.ts
│   │   ├── movie.ts
│   │   ├── theatre.ts
│   │   ├── show.ts
│   │   └── booking.ts
│   │
│   ├── utils/
│   │   └── formatters.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## **4. Purpose of each folder**

| Folder     | Responsibility                     |
| ---------- | ---------------------------------- |
| api        | Centralized Axios configuration    |
| assets     | Images, logos and static resources |
| components | Reusable UI components             |
| context    | Global authentication state        |
| hooks      | Reusable React logic               |
| pages      | Complete application screens       |
| routes     | Navigation and access control      |
| schemas    | Zod validation rules               |
| services   | Backend REST API calls             |
| types      | TypeScript interfaces and types    |
| utils      | Reusable helper functions          |

## **5. Frontend to backend workflow**

## **6. Frontend configuration**

**File:&#x20;**`.env`

```
VITE_API_BASE_URL=http://localhost:8080/api
```

**File:&#x20;**`vite.config.ts`

```
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**File:&#x20;**`src/index.css`

```
@import "tailwindcss";
```

## **7. Website theme**

I suggest a modern cinematic dark theme.

Primary

\#E50914

Background

\#0F1014

Cards

\#1C1D24

Text

\#FFFFFF

Secondary text

\#9CA3AF

Available seat

\#22C55E

Selected seat

\#2563EB

Booked seat

\#6B7280

## **8. Frontend development tracker**

# **0/16**

0% completed

1\. Project creation

2\. Dependencies installation

3\. Folder structure

4\. Theme and configuration

5\. Reusable components

6\. Registration and login

7\. Authentication context

8\. Protected routes

9\. Movie listing and details

10\. Show selection

11\. Seat selection

12\. Booking confirmation

13\. My bookings

14\. Admin dashboard

15\. Backend integration

16\. Final testing

## **9. Final project structure**

```
movie-booking-system/
├── backend/       # Spring Boot + Java
├── frontend/      # React + TypeScript
├── database/      # MySQL scripts
├── README.md
└── .gitignore
```

### **Current development priority**

We will complete the backend and database first, as you requested. Your frontend team member can use this architecture to initialize the frontend simultaneously.

**Next backend task: Entity and Enums packages.**

The frontend architecture and theme are proposed defaults. API integration will be finalized after our backend endpoints are implemented and tested.
