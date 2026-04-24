# Productr - Product Management Dashboard

A fullstack product management application built with React.js, Node.js, Express.js, and MongoDB.

## Features

- **Authentication**: OTP-based login system
- **Product Management**: Full CRUD operations for products
- **Image Upload**: Upload and manage product images
- **Publish/Unpublish**: Control product visibility
- **Search**: Search products by name or brand
- **Responsive Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: React.js, React Router, Axios, React Icons, React Toastify
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Auth**: JWT + OTP-based authentication
- **File Upload**: Multer

## Project Structure

```
fullstack-assignment/
├── client/           # React.js frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Auth context
│   │   ├── pages/        # Page components
│   │   ├── services/     # API service functions
│   │   └── styles/       # CSS files
│   └── package.json
├── server/           # Node.js + Express backend
│   ├── config/       # DB configuration
│   ├── middleware/    # Auth middleware
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   ├── uploads/      # Uploaded images
│   ├── index.js      # Entry point
│   └── seed.js       # Database seeder
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm

### Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/productr
JWT_SECRET=your_jwt_secret_key
```

### Backend Setup

```bash
cd server
npm install
npm run seed    # Seed the database with sample data
npm run dev     # Start the server on port 5000
```

### Frontend Setup

```bash
cd client
npm install
npm start       # Start React dev server on port 3000
```

### Running Both

Open two terminals:
1. Terminal 1: `cd server && npm run dev`
2. Terminal 2: `cd client && npm start`

Visit `http://localhost:3000` in your browser.

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Send OTP to email |
| POST | `/api/auth/verify-otp` | Verify OTP, get JWT |
| POST | `/api/auth/resend-otp` | Resend OTP |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| PATCH | `/api/products/:id/publish` | Toggle publish |

## Sample Login

After seeding, use: `acme@gmail.com`

The OTP will be displayed in the browser toast notification (dev mode).
