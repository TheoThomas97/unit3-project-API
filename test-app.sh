#!/bin/bash
echo "🚀 Testing Music API Application..."
echo ""

# Test backend
echo "📡 Testing Backend (localhost:3001)..."
backend_response=$(curl -s http://localhost:3001/ 2>/dev/null)
if [ $? -eq 0 ] && [ ! -z "$backend_response" ]; then
    echo "✅ Backend is running!"
    echo "Response: $backend_response"
else
    echo "❌ Backend is not responding"
fi

echo ""

# Test frontend
echo "🎨 Testing Frontend (localhost:5173)..."
frontend_response=$(curl -s -I http://localhost:5173/ 2>/dev/null | head -1)
if [ $? -eq 0 ] && [[ "$frontend_response" == *"200"* ]]; then
    echo "✅ Frontend is running!"
    echo "Response: $frontend_response"
else
    echo "❌ Frontend is not responding"
fi

echo ""
echo "🔗 Application URLs:"
echo "Frontend: http://localhost:5173"
echo "Backend API: http://localhost:3001"
echo ""
echo "📝 To test registration:"
echo "1. Open http://localhost:5173 in your browser"
echo "2. Go to the registration page"
echo "3. Fill out the form and check browser console for any errors"
