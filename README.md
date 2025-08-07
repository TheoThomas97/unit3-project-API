# Music API - Express & MongoDB with React Frontend

A complete full-stack application for managing songs with user authentication. Built with Express.js, MongoDB, JWT authentication, and a React frontend.

## Project Structure

```
├── music-frontend/      # React frontend application
├── models/             # MongoDB models (User, Song)
├── routes/             # Express API routes
├── middleware/         # Authentication middleware
├── server.js          # Main Express server
└── README.md          # This file
```

## Features

### Backend API
- **User Authentication**: JWT-based authentication with registration and login
- **Song Management**: Full CRUD operations for songs
- **Role-Based Access**: User and admin roles with different permissions
- **Search & Filtering**: Search songs by title, artist, genre
- **Pagination**: Paginated results for better performance
- **Data Validation**: Comprehensive input validation
- **Security**: Password hashing, JWT tokens, and protected routes

### Frontend Application
- **Modern React UI**: Built with Vite and Material-UI
- **Authentication Flows**: Login/Register forms with JWT storage
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Live search, filtering, and pagination
- **Form Validation**: Client-side validation with helpful error messages
- **Protected Routes**: Route-level authentication protection

## Recent Improvements & Bug Fixes

### ✅ Code Quality Improvements
- **CORS Configuration**: Properly configured CORS to allow frontend origin
- **Error Handling**: Enhanced error boundaries and user-friendly error messages  
- **Input Validation**: Added duration format validation and search input sanitization
- **Memory Leaks**: Fixed potential memory leaks in authentication context
- **API Security**: Improved authentication flow and token management
- **Build Optimization**: Added environment variables for API configuration

### 🔧 Bug Fixes
- Fixed duration input validation in song form (supports both seconds and MM:SS format)
- Improved error handling in API service with better 401 redirect logic
- Enhanced profile update logic to only check for conflicts when values actually change
- Fixed start-app.sh script with better process cleanup
- Added error boundaries to prevent app crashes
- Improved loading states across all components

### 🛡️ Security Enhancements
- Added input sanitization for search queries
- Better JWT token handling and automatic logout
- Secure environment variable configuration
- Protected route access control improvements

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express-validator
- **Security**: bcryptjs for password hashing
- **Environment**: dotenv for configuration

## Getting Started

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn

### Backend Setup

1. Clone the repository
```bash
git clone <repository-url>
cd unit3-project-API
```

2. Install backend dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb+srv://theo97:Saffiyah123@seb.flilegl.mongodb.net/musicData?retryWrites=true&w=majority&appName=SEB
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
PORT=3001
NODE_ENV=development
```

4. Test the backend connection
```bash
npm run test-connection
```

5. Start the backend server
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The backend API will start on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory
```bash
cd music-frontend
```

2. Install frontend dependencies
```bash
npm install
```

3. Start the frontend development server
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### Full Application Access

Once both servers are running:
- **Frontend**: http://localhost:5173 (React app)
- **Backend API**: http://localhost:3001/api (Express API)

## Quick Start Guide

### Option 1: One-Command Startup (Recommended)
```bash
./start-app.sh
```
This script will automatically:
- Install dependencies if needed
- Test MongoDB connection
- Start both backend and frontend servers
- Provide access URLs

### Option 2: Manual Startup
1. **Start Backend**: `npm run dev` (in root directory)
2. **Start Frontend**: `npm run dev` (in music-frontend directory)
3. **Visit App**: http://localhost:5173
4. **Create Account**: Click "Get Started" to register
5. **Add Songs**: Navigate to Songs page and click the "+" button
6. **Explore**: Search, filter, and manage your music library!

## API Endpoints

### Base URL
```
http://localhost:3001/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "login": "john@example.com",  // Can be email or username
  "password": "SecurePass123"
}
```

#### Get Current User Profile
```http
GET /api/auth/me
Authorization: Bearer <your_jwt_token>
```

#### Update User Profile
```http
PUT /api/auth/me
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "username": "new_username",
  "email": "new@example.com"
}
```

### Song Endpoints

#### Get All Songs (with pagination and filtering)
```http
GET /api/songs?page=1&limit=10&genre=Pop&artist=Taylor&search=love
```

Query Parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Songs per page (default: 10, max: 100)
- `genre` (optional): Filter by genre
- `artist` (optional): Filter by artist name (partial match)
- `search` (optional): Text search in title, artist, album

#### Get Single Song
```http
GET /api/songs/:id
```

#### Create New Song
```http
POST /api/songs
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Shape of You",
  "artist": "Ed Sheeran",
  "album": "÷ (Divide)",
  "genre": "Pop",
  "duration": 233,
  "releaseYear": 2017,
  "rating": 4.5,
  "lyrics": "The club isn't the best place to find a lover...",
  "isExplicit": false,
  "tags": ["romantic", "upbeat"]
}
```

#### Update Song
```http
PUT /api/songs/:id
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Updated Song Title",
  "rating": 5.0
}
```

#### Delete Song
```http
DELETE /api/songs/:id
Authorization: Bearer <your_jwt_token>
```

#### Increment Stream Count
```http
POST /api/songs/:id/stream
```

#### Get Songs Statistics (Admin Only)
```http
GET /api/songs/stats/overview
Authorization: Bearer <admin_jwt_token>
```

## Data Models

### User Model
```javascript
{
  username: String (required, unique, 3-30 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

### Song Model
```javascript
{
  title: String (required, max 100 chars),
  artist: String (required, max 100 chars),
  album: String (optional, max 100 chars),
  genre: String (required, enum: genres),
  duration: Number (required, 1-7200 seconds),
  releaseYear: Number (optional, 1900-current year+1),
  rating: Number (optional, 1-5),
  lyrics: String (optional, max 5000 chars),
  streamCount: Number (default: 0),
  isExplicit: Boolean (default: false),
  tags: [String] (optional, max 30 chars each),
  addedBy: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

## Available Genres
- Pop
- Rock
- Hip-Hop
- R&B
- Country
- Electronic
- Jazz
- Classical
- Reggae
- Blues
- Folk
- Indie
- Alternative
- Metal
- Punk
- Other

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Tokens expire after 7 days.

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Array of validation errors (if applicable)
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Testing the API

You can test the API using tools like:
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- [Thunder Client](https://www.thunderclient.com/) (VS Code extension)
- curl commands

### Example curl commands:

```bash
# Register a new user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"TestPass123"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"login":"test@example.com","password":"TestPass123"}'

# Create a song (replace TOKEN with your JWT)
curl -X POST http://localhost:3001/api/songs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"Test Song","artist":"Test Artist","genre":"Pop","duration":180}'

# Get all songs
curl http://localhost:3001/api/songs
```

## Development

### Project Structure
```
├── models/
│   ├── User.js          # User model and schema
│   └── Song.js          # Song model and schema
├── routes/
│   ├── auth.js          # Authentication routes
│   └── songs.js         # Song CRUD routes
├── middleware/
│   └── auth.js          # JWT authentication middleware
├── .env                 # Environment variables
├── .gitignore          # Git ignore file
├── package.json        # Dependencies and scripts
├── server.js           # Main server file
└── README.md           # This file
```

### Scripts
- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm run test-connection` - Test MongoDB connection

### Sample Data
The `test-data.js` file contains sample user registration, login data, and song examples you can use to test the API endpoints.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.