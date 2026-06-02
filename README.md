# Bounty High — Admin Dashboard

A modern, fully responsive admin dashboard built with React. Designed with a clean UI, smooth animations, and dark mode support.

---

## Live Preview

> Run locally with `npm start` — opens at `http://localhost:3000`

---

## Features

- **Dashboard** — KPI stat cards with animated counters, revenue area chart, sales bar chart, user growth chart, and recent activity feed
- **Analytics** — Revenue vs sales trend, user growth, traffic source pie chart, and monthly performance report with period filters (6M / 1Y / All)
- **Users** — Paginated user table with search, role filter, status badges, and sortable columns
- **Settings** — Profile editor, notification preferences, security/password update, and appearance (dark mode + accent color)
- **Dark Mode** — Toggle between light and dark theme, persisted in localStorage
- **Responsive** — Fully mobile-friendly with a collapsible sidebar and mobile drawer
- **Smooth Animations** — Page transitions and UI animations powered by Framer Motion

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| React Router v7 | Client-side routing |
| Tailwind CSS v3 | Utility-first styling |
| Framer Motion | Animations and transitions |
| Recharts | Charts and data visualization |
| React Icons | Icon library |

---

## Project Structure

```
src/
├── components/
│   ├── ChartCard/       # Reusable chart wrapper card
│   ├── Sidebar/         # Collapsible sidebar with navigation
│   ├── StatCard/        # KPI stat card with animated counter
│   ├── Topbar/          # Top navigation bar
│   ├── UserTable/       # Paginated user data table
│   └── LoadingSkeleton  # Loading placeholder component
├── context/
│   └── ThemeContext      # Dark/light mode global state
├── hooks/
│   └── useCounter        # Animated number counter hook
├── layouts/
│   └── MainLayout        # App shell with sidebar + topbar
├── pages/
│   ├── Dashboard/        # Main dashboard overview
│   ├── Analytics/        # Detailed analytics and charts
│   ├── Users/            # User management table
│   └── Settings/         # Account and app settings
└── utils/
    └── mockData          # Static mock data for charts and tables
```

---

## Getting Started

### Prerequisites
- Node.js v16+
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd Dashboard

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

---

## Pages Overview

### Dashboard
The home screen showing 6 KPI cards (Total Users, Revenue, Sales, Orders, Conversion, Satisfaction), a revenue overview chart, monthly sales bar chart, user growth chart, and a live activity feed.

### Analytics
Deep-dive metrics with a period selector. Includes a revenue vs sales line chart, user growth area chart, traffic source pie chart, and a grouped bar chart for monthly performance.

### Users
A searchable and filterable table of 50 users with pagination, role badges, status indicators, and join dates.

### Settings
Tabbed settings panel covering profile info, notification toggles, password/security, and appearance customization.

---

## Author

Built by **Pugazhmani** as a frontend portfolio project demonstrating React architecture, component design, and data visualization skills.
