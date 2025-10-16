# Bus Time Table & Route Management System

A comprehensive web application for Sri Lankan public transport bus time table and route management built with Next.js, Prisma, and MySQL.

## 🎯 Features

- **Public Routes**: Browse and search bus routes
- **Real-time Schedules**: View accurate bus timetables and next departure times
- **Bus Information**: Detailed information about Private and CTB buses
- **Admin Dashboard**: Manage routes, buses, and timetables
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Works on all devices

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript
- **Styling**: Tailwind CSS
- **Database**: MySQL with Prisma ORM
- **Icons**: Lucide React
- **Authentication**: NextAuth.js (ready for implementation)

## 📋 Database Schema

- **Route**: id, name, startPoint, endPoint, distance, averageDuration
- **Bus**: id, busNumber, routeId, type (Private | CTB)
- **Timetable**: id, busId, departureTime, arrivalTime, stops, dayType
- **AdminUser**: id, email, password (hashed)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MySQL database server

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd bus-time-management
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
# Copy .env.example to .env and update with your database credentials
DATABASE_URL="mysql://username:password@localhost:3306/bus_management"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

4. Set up the database
```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Optional: Seed the database
npx prisma db seed
```

5. Start the development server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API endpoints
│   │   ├── routes/        # Route-related APIs
│   │   ├── buses/         # Bus-related APIs
│   │   └── admin/         # Admin APIs
│   ├── routes/            # Route detail pages
│   └── admin/             # Admin dashboard pages
├── components/            # Reusable React components
├── lib/                  # Utilities and database connection
├── types/                # TypeScript type definitions
└── styles/               # Global styles
```

## 🔗 API Endpoints

- `GET /api/routes` - Get all routes
- `GET /api/routes/[id]/buses` - Get buses for a specific route
- `GET /api/buses/[id]/timetable` - Get timetable for a specific bus
- `POST /api/admin/add-route` - Add new route (Admin)
- `POST /api/admin/add-bus` - Add new bus (Admin)
- `POST /api/admin/add-timetable` - Add new timetable (Admin)

## 🎨 Features Implemented

- ✅ Home page with route selection
- ✅ Route details with bus listings
- ✅ Bus timetable display
- ✅ Dark/Light mode toggle
- ✅ Responsive design
- ✅ TypeScript integration
- ✅ Prisma database schema
- ✅ API endpoints structure

## 🚧 Coming Soon

- Admin authentication and dashboard
- Real-time bus tracking
- Push notifications
- Advanced search and filtering
- Mobile app version

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
