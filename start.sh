#!/bin/bash

# SaaS Promo Video Generator - Start Script

echo "🎬 SaaS Promo Video Generator"
echo "=============================="
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚙️ Creating .env file..."
    cp .env.example .env
fi

echo "🚀 Starting server..."
echo ""
echo "📍 Server running on: http://localhost:5000"
echo "🌐 Open your browser and visit: http://localhost:5000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
