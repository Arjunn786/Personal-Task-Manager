#!/bin/bash

echo "🚀 Setting up Personal Task Manager..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

echo "🔧 Installing additional dependencies..."
npm install --save-dev @types/node

echo "✅ Setup complete!"
echo ""
echo "📝 To start the development server:"
echo "   npm run dev"
echo ""
echo "🌐 The app will be available at: http://localhost:5173"
echo ""
echo "📚 Demo Login:"
echo "   Email: any email (e.g., demo@example.com)"
echo "   Password: any password"
echo ""
echo "🎉 Happy coding!"