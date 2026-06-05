# New Car Rental MERN Website

A simple MERN stack car rental website with:

- React frontend
- Express backend API
- MongoDB database through Mongoose

## Project Structure

```text
newcarrental/
  backend/
    src/
      models/
      routes/
      server.js
    .env.example
    package.json
  frontend/
    src/
      App.jsx
      main.jsx
      styles.css
    index.html
    package.json
  package.json
```

## Setup

1. Install dependencies:

```bash
npm run install:all
npm install
```

2. Create backend environment file:

```bash
copy backend\.env.example backend\.env
```

3. Update `backend/.env` with your MongoDB connection string.

For local MongoDB:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/new-car-rental
```

For MongoDB Atlas, paste your Atlas connection string.

4. Start the app:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:5000/api`

## API Routes

- `GET /api/cars` returns available cars.
- `GET /api/bookings` returns bookings from MongoDB.
- `POST /api/bookings` creates a new booking.

