# Dream Home Project

A full-stack MERN application for a construction/real estate site where users can rent or sell properties.

## Features

- **Property Management**: Complete CRUD operations for properties (Create, Read, Update, Delete)
- **User Authentication**: Registration and login functionality
- **User Dashboard**: Profile management and user property listings
- **Property Listings**: Browse, search, and filter properties
- **Property Details**: View detailed property information with images
- **Image Upload**: Support for multiple property images

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React, Material-UI, Axios
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer for image handling

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (v14 or higher)
- MongoDB Local Server OR MongoDB Atlas account
- npm or yarn

## Setup Instructions

### 1. Database Setup

**Option A: MongoDB Local Server**
- Install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB service

**Option B: MongoDB Atlas (Cloud) - Recommended**
- Create a free account at [mongodb.com/atlas](https://mongodb.com/atlas)
- Create a new cluster
- Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/database`)

### 2. Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables:
   - Copy `.env` file and update the values:
     ```
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_super_secret_jwt_key
     PORT=5000
     ```
   - If using MongoDB Atlas, replace `mongodb://localhost:27017/dreamhome` with your Atlas connection string

4. Start the backend server:
   ```
   npm run dev
   ```
   The server will run on http://localhost:5000

### 3. Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend development server:
   ```
   npm start
   ```
   The app will open at http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `GET /api/properties/:id` - Get property by ID
- `POST /api/properties` - Create new property (authenticated)
- `PUT /api/properties/:id` - Update property (owner only)
- `DELETE /api/properties/:id` - Delete property (owner only)
- `GET /api/properties/my/listings` - Get user's properties

## Usage

1. **Registration/Login**: Create an account or log in to access property features

2. **Browse Properties**: View all available properties with search and filtering options

3. **Add Properties**: Authenticated users can list their properties for sale/rent

4. **Manage Properties**: Edit or delete your own property listings through the Profile dashboard

5. **User Dashboard**: View your profile information and manage your property listings

## Project Structure

```
dream-home-project/
├── backend/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication & other middleware
│   ├── upload/          # Image upload directory
│   ├── server.js        # Main server file
│   └── .env             # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context for auth
│   │   ├── utils/       # Utility functions and API calls
│   │   └── App.js       # Main App component
│   └── public/          # Static assets
└── README.md
```

## Features Implemented

- ✅ User authentication (register/login)
- ✅ Property CRUD operations
- ✅ Property search and filtering
- ✅ Image upload for properties
- ✅ User dashboard with profile management
- ✅ Responsive design with Material-UI
- ✅ JWT-based authentication
- ✅ Protected routes
- ✅ Form validation
- ✅ Image preview and management

## Running Tests

To run the application:

1. Start MongoDB database
2. Start backend server: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm start`

Visit http://localhost:3000 to use the application.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request
