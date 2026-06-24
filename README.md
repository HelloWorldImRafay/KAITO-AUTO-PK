# Kaito Auto PK

A full-stack car auction marketplace that brings the Japanese used-car auction model to the Pakistani market — buyers can browse vehicles by category and auction grade, place bids, and estimate the true landed cost of an import before committing.

## Features

- **Role-based dashboards** — separate views and permissions for Buyers, Sellers, Dealers, and Admins
- **Vehicle discovery** — browse and filter listings by category and Japanese auction grade
- **Bidding interface** — place and track bids on listed vehicles
- **Landed cost estimator** — breaks down import duty, shipping, and bank charges to show the real cost of a vehicle
- **Identity verification flow** — onboarding step for account trust and safety
- **User signup**

## Tech Stack

**Frontend**
- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Radix UI (shadcn-style components)
- React Router
- Framer Motion
- Recharts
- Axios

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose

## Project Structure

```
kaito/
├── backend/
│   ├── models/        # Mongoose schemas (User, Vehicle)
│   ├── routes/        # Express routes (vehicles)
│   └── server.js      # Express app entry point
└── frontend/
    └── src/
        ├── components/ # Pages, dashboards, UI components
        ├── App.tsx
        └── main.tsx
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm
- A MongoDB connection string (MongoDB Atlas or local)

### Clone the repo
```bash
git clone https://github.com/HelloWorldImRafay/KAITO-AUTO-PK.git
cd KAITO-AUTO-PK
```

### Backend setup
```bash
cd backend
npm install
```
Create a `.env` file in `backend/`:
```
MONGO_URI=your_mongodb_connection_string
```
Run the server:
```bash
node server.js
```
The API runs on `http://localhost:3000`.

### Frontend setup
In a separate terminal:
```bash
cd frontend
npm install
npm run dev
```
The app runs on `http://localhost:5173`.

## Roadmap

- [ ] User authentication / login flow
- [ ] Password hashing for stored credentials
- [ ] Persist bids to the backend
- [ ] Deploy to production

## Author

**Abdul Raffay**
BS Cyber Security, FAST University Islamabad
