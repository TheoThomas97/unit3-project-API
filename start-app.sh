#!/bin/bash

# Start both backend and frontend servers for the Music API application

echo "🎵 Starting Music API Full-Stack Application..."
echo ""

# Check if we're in the right directory
if [ ! -f "server.js" ]; then
    echo "❌ Error: Please run this script from the root directory of the project"
    exit 1
fi

# Check if node_modules exist for backend
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

# Check if frontend directory exists
if [ ! -d "music-frontend" ]; then
    echo "❌ Error: Frontend directory not found"
    exit 1
fi

# Check if node_modules exist for frontend
if [ ! -d "music-frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd music-frontend && npm install && cd ..
fi

echo "🔧 Testing MongoDB connection..."
npm run test-connection

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ MongoDB connection successful!"
    echo ""
    
    # Check if ports are already in use
    echo "🔍 Checking for existing servers..."
    if lsof -ti:3001 >/dev/null 2>&1; then
        echo "⚠️  Port 3001 is already in use. Stopping existing processes..."
        lsof -ti:3001 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
    
    if lsof -ti:5173 >/dev/null 2>&1; then
        echo "⚠️  Port 5173 is already in use. Stopping existing processes..."
        lsof -ti:5173 | xargs kill -9 2>/dev/null || true
        sleep 2
    fi
    
    echo "🚀 Starting servers..."
    echo "   Backend API: http://localhost:3001"
    echo "   Frontend App: http://localhost:5173"
    echo ""
    echo "Press Ctrl+C to stop both servers"
    echo ""
    
    # Start backend in background
    npm run dev &
    BACKEND_PID=$!
    
    # Wait a moment for backend to start
    sleep 3
    
    # Start frontend in background
    cd music-frontend && npm run dev &
    FRONTEND_PID=$!
    
    # Function to cleanup processes
    cleanup() {
        echo ""
        echo "🛑 Stopping servers..."
        if [ ! -z "$BACKEND_PID" ]; then
            kill $BACKEND_PID 2>/dev/null
        fi
        if [ ! -z "$FRONTEND_PID" ]; then
            kill $FRONTEND_PID 2>/dev/null
        fi
        # Give processes time to terminate gracefully
        sleep 2
        # Force kill if still running
        if [ ! -z "$BACKEND_PID" ]; then
            kill -9 $BACKEND_PID 2>/dev/null
        fi
        if [ ! -z "$FRONTEND_PID" ]; then
            kill -9 $FRONTEND_PID 2>/dev/null
        fi
        echo "✅ Servers stopped successfully"
        exit 0
    }
    
    # Set up signal handlers
    trap cleanup SIGINT SIGTERM
    
    # Wait for both processes
    wait $BACKEND_PID
    wait $FRONTEND_PID
else
    echo "❌ MongoDB connection failed. Please check your connection and try again."
    exit 1
fi
