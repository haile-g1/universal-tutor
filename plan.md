# Implementation Plan: Professional University Tutoring Website

Build a frontend-focused professional tutoring platform for university students with a "Premium" content access model. Since no backend/database is available, we will simulate authentication and payment status using `localStorage`.

## Scope & Non-Goals
- **Goals**: Professional UI, Material Dashboard, Protected Routes (simulated), Search/Filter, Video Player with Sidebar.
- **Non-Goals**: Real Supabase/Firebase integration, Real Stripe payments, Real PDF/Video file hosting (will use placeholders).

## Assumptions & Open Questions
- **Auth**: Simulated using `localStorage` (e.g., `isLoggedIn`, `isPremium`).
- **Data**: Mock data for Materials (Notes, Exercises, Exams, Videos) will be used.
- **Payments**: "Subscribe" button will simulate a successful Stripe checkout and set `is_premium: true` in `localStorage`.

## Affected Areas
- **Frontend**: Navigation, Home, Pricing, Login (Mock), Materials Dashboard, Video Player.
- **State Management**: React state and `localStorage` for user session and premium status.

## Phase 1: Core Layout & Navigation
- **Owner**: `frontend_engineer`
- **Deliverables**:
    - App layout with a professional Blue/White Tailwind theme.
    - Navbar: Home, Materials, Pricing, Login.
    - Hero section on Home page with "Get Started" CTA.
    - Basic routing using `react-router-dom`.

## Phase 2: Simulated Auth & Premium Flow
- **Owner**: `frontend_engineer`
- **Deliverables**:
    - Login Page: Simple form that sets `isLoggedIn: true` in `localStorage`.
    - Pricing Page: "Premium Plan" card.
    - Checkout Simulation: A "Subscribe" button that updates `isPremium: true`.
    - Protected Route component to redirect non-logged-in or non-premium users.

## Phase 3: Materials Dashboard & Content System
- **Owner**: `frontend_engineer`
- **Deliverables**:
    - Materials Dashboard with 4 tabs: Short Notes, Worked Exercises, Previous Exams, Videos.
    - Search Bar: Filter content by "Course Code" (e.g., CS101).
    - `MaterialCard` component: Title, Category, Course Code, and Action button.
    - Mock data array for all material types.

## Phase 4: Video Integration & Sidebar
- **Owner**: `frontend_engineer`
- **Deliverables**:
    - Detailed Video View: Sidebar with lesson list, Main Video Player (YouTube embed).
    - "Download Notes" button below the video linking to a PDF placeholder.
    - Responsive layout for the video player and sidebar.

## Phase 5: Final Polish & Refinement
- **Owner**: `quick_fix_engineer`
- **Deliverables**:
    - CSS/Tailwind refinements for "Academic" look.
    - Lucide-icons integration for categories.
    - Final check of mobile responsiveness.
