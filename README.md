# LiveGPS — Enterprise Real-Time Tracking Platform Demo

> A premium, clickable frontend simulation of an enterprise real-time GPS tracking platform built for client presentations.

**Built with:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Zustand · Lucide Icons

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
open http://localhost:3000
```

## 📋 Requirements

- Node.js 18+ (v20+ recommended)
- npm 9+

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles, Tailwind v4 config
│   ├── layout.tsx           # Root layout with theme support
│   ├── page.tsx             # Landing page (hero, features, architecture)
│   └── demo/
│       └── page.tsx         # Main demo hub (all modules accessible)
├── components/
│   ├── ui/                  # shadcn-style base components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── avatar.tsx
│   │   ├── separator.tsx
│   │   ├── progress.tsx
│   │   └── sheet.tsx
│   ├── landing/             # Landing page sections
│   │   ├── header.tsx
│   │   ├── hero-section.tsx
│   │   ├── features-section.tsx
│   │   ├── why-choose-us.tsx
│   │   ├── architecture-section.tsx
│   │   ├── cta-section.tsx
│   │   └── footer.tsx
│   ├── tracking/
│   │   └── map-view.tsx     # Interactive map with vehicles, geofences
│   ├── user-app/
│   │   ├── mobile-frame.tsx  # iPhone-style device frame
│   │   ├── login-screen.tsx
│   │   ├── register-screen.tsx
│   │   ├── home-screen.tsx
│   │   └── service-booking-flow.tsx  # Complete booking flow
│   ├── partner-app/
│   │   └── partner-flow.tsx  # Online/offline, earnings, trips
│   ├── admin/
│   │   └── admin-dashboard.tsx  # Full admin panel
│   ├── presentation/
│   │   └── presentation-mode.tsx  # Auto-play demo
│   ├── shared/
│   │   ├── architecture-modal.tsx
│   │   └── notification-center.tsx
│   └── theme-toggle.tsx
├── lib/
│   ├── types.ts             # All TypeScript interfaces
│   ├── utils.ts             # Utility functions
│   ├── mock-data.ts         # Seed data for all entities
│   └── socket-simulation.ts # Mock WebSocket events
└── store/
    └── app-store.ts         # Zustand global state
```

## 🎯 Modules

### 1. Landing Page (`/`)
Modern homepage with animated map preview, features grid, architecture visualization, and CTA sections. Smooth scroll navigation.

### 2. User App Simulation (`/demo` → "User App" tab)
iPhone-style mobile frame with:
- Login / Registration
- Service selection (Ride, Delivery, Parcel, Rental)
- Real-time trip booking flow with animated status transitions
- Partner matching (simulated)
- ETA countdown
- Call & Chat buttons
- Trip completion & rating

### 3. Partner App Simulation (`/demo` → "Partner App" tab)
Driver-side experience including:
- Online/Offline toggle with animated switch
- Incoming trip requests with Accept/Reject
- Earnings dashboard with chart visualization
- Trip history
- Profile management

### 4. Real-Time Tracking (`/demo` → "Live Tracking" tab)
**The centerpiece.** Animated map dashboard featuring:
- Multiple moving vehicle markers with heading direction
- Position updates every 3 seconds via simulated WebSocket
- Vehicle info popups (speed, battery, status)
- Geofence zone visualization
- Speed badges & live timestamps
- Zoom/pan controls
- Standard/Satellite map toggle

### 5. Admin Dashboard (`/demo` → "Admin Panel" tab)
Full enterprise panel with:
- Overview with system metrics (CPU, memory, connections)
- Live tracking monitor
- Active trips management
- Partner management
- Earnings analytics with bar charts
- Demand heatmap view
- Notification center
- System health indicators

### 6. Presentation Mode (`/demo` → "▶ Demo" tab)
Automated 24-second demo that plays the complete flow:
```
User books service → Partner receives → Partner accepts →
Vehicle moves on map → ETA changes → Trip completes →
Payment success → Dashboard updates
```

### 7. Wow Factors
- System architecture modal with detailed tech stack
- Live server health monitor bar (CPU, WebSocket, Redis, PostGIS)
- Dark/Light mode toggle
- Real-time notification center
- Animated route lines on map
- Battery level & GPS status indicators

## 🔧 Mock Data

All data is simulated. The platform includes realistic mock data for:
- **5 partners** with vehicles (Tesla, Toyota, Honda, Ford, Bajaj)
- **Trips** with routes through NYC landmarks
- **Geo-fences** around Times Square, Financial District, Central Park
- **Earnings data** for charts
- **System metrics** (CPU, memory, connections)
- **Notifications** with various types

The mock socket service (`socket-simulation.ts`) provides:
- Vehicle position updates every 3 seconds
- Trip progress simulation
- System metrics updates every 5 seconds
- Demo mode events for presentations

## 🎨 Design System

- **Primary:** Blue (#3B82F6) — Trust, reliability
- **Secondary:** Slate-based neutrals
- **Typography:** Geist (Vercel's font family)
- **Animations:** Framer Motion for smooth transitions
- **Icons:** Lucide React icon library
- **Dark Mode:** System-aware with manual toggle

## 📊 Client Presentation Guide

### Before the meeting:
```bash
npm run dev
# Open http://localhost:3000
```

### Demo Script (3-4 minutes):

1. **Start on Landing Page** (30s)
   - "This is LiveGPS — an enterprise real-time tracking platform"
   - Scroll through features and architecture

2. **Go to Live Tracking** (45s)
   - "Watch vehicles move in real-time on the map"
   - Click a vehicle to show info popup
   - Point out geofence zones and speed indicators

3. **Show User App** (45s)
   - Click "User App" tab
   - Log in with demo credentials (click Sign In)
   - Select a service (e.g., Ride)
   - Watch the booking flow animate through finding, arriving, in-progress, and completion

4. **Show Partner App** (30s)
   - Switch to "Partner App" tab
   - Toggle Online/Offline
   - Show incoming request and earnings dashboard

5. **Show Admin Panel** (30s)
   - Navigate through Overview, Live Tracking, and Earnings
   - Point out real-time metrics

6. **Run Presentation Mode** (30s)
   - Click "▶ Demo" tab
   - Press "Start Demo"
   - Let the automated flow play (24 seconds)

### Key talking points:
- "All data updates in real-time via WebSocket"
- "The architecture is microservices-based and cloud-native"
- "The system handles millions of concurrent users"
- "Everything you see is built with modern TypeScript and Next.js"

## 🔄 Future Conversion to Production

The architecture is designed for easy migration:
1. Replace `socket-simulation.ts` with real Socket.io server
2. Replace mock data with API calls
3. Add authentication provider (NextAuth, Clerk, etc.)
4. Connect to PostgreSQL/PostGIS for spatial queries
5. Add Redis for caching and pub/sub
6. Deploy on AWS/GCP/Azure with Kubernetes

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 16 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Zustand | State management |
| Lucide React | Icons |
| Recharts | Charts |
| Socket.io (simulated) | Real-time events |

## 📝 License

Demo project for presentation purposes.
