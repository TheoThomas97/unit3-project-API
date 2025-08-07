# Music API Frontend

A modern React frontend for the Music API, built with Vite, Material-UI, and React Router.

## Features

### 🔐 Authentication
- User registration and login
- JWT token management with localStorage
- Protected routes and role-based access
- Automatic token refresh and logout

### 🎵 Music Management
- Browse and search music library
- Add new songs with detailed information
- Edit and delete songs (owner/admin only)
- Stream counting and ratings
- Genre filtering and pagination

### 🎨 User Experience
- Responsive design with Material-UI
- Loading states and error handling
- Success/error notifications
- Form validation with React Hook Form
- Modern, intuitive interface

### 👤 User Features
- Profile management
- Account statistics (coming soon)
- Admin dashboard (for admin users)

## Tech Stack

- **Frontend Framework**: React 19+ with Vite
- **UI Library**: Material-UI (MUI) v6
- **Routing**: React Router v6
- **State Management**: React Context API
- **Form Handling**: React Hook Form with Yup validation
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API running on http://localhost:3001

### Installation

1. Navigate to the frontend directory:
```bash
cd music-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Available Scripts

- `npm run dev` - Start development server on port 5173
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation bar
│   └── ProtectedRoute.jsx # Route protection
├── contexts/           # React Context providers
│   └── AuthContext.jsx # Authentication state
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Login.jsx       # Login form
│   ├── Register.jsx    # Registration form
│   ├── SongsList.jsx   # Songs library
│   ├── SongForm.jsx    # Add/edit song form
│   └── Profile.jsx     # User profile
├── services/           # API services
│   └── api.js         # Axios configuration & API calls
├── App.jsx            # Main app component
└── main.jsx           # App entry point
```

## API Integration

The frontend connects to the backend API running on `http://localhost:3001/api`. The API service handles:

- Automatic JWT token inclusion in requests
- Response interceptors for error handling
- Automatic logout on 401 errors
- Centralized API endpoint management

## Usage Examples

### Basic Authentication Flow
1. Visit the home page
2. Click "Get Started" or "Sign In"
3. Create an account or log in
4. Access the protected song library

### Adding a Song
1. Navigate to the Songs page
2. Click the "+" floating action button
3. Fill out the song form
4. Submit to add to the library

### Searching Songs
1. Use the search bar to find songs by title, artist, or album
2. Filter by genre using the dropdown
3. Filter by artist name in the text field
4. Use pagination to browse large results+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
