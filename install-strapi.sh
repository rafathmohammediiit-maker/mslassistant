#!/bin/bash

# Strapi Installation Script for Mac/Linux
# This script automates the Strapi installation process

set -e

echo ""
echo "========================================"
echo "  Strapi Installation - MSL Assistant"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js version:"
node --version
echo ""

# Navigate to Documents
cd "$HOME/Documents"

# Check if strapi-msl exists
if [ -d "strapi-msl" ]; then
    echo "strapi-msl directory already exists"
    echo "Skipping creation..."
else
    echo "Creating strapi-msl directory..."
    mkdir -p strapi-msl
    echo "Created strapi-msl directory"
fi

echo ""
echo "========================================"
echo "  Installing Strapi..."
echo "========================================"
echo ""

cd strapi-msl

# Install Strapi with SQLite (quickstart)
echo "Running: npm create strapi-app@latest . -- --quickstart"
echo "This may take a few minutes..."
echo ""

npm create strapi-app@latest . -- --quickstart

if [ $? -ne 0 ]; then
    echo ""
    echo "Error: Strapi installation failed"
    echo "Please check the error message above"
    exit 1
fi

echo ""
echo "========================================"
echo "  Strapi Installation Complete!"
echo "========================================"
echo ""
echo "Your Strapi project is ready in:"
echo "$HOME/Documents/strapi-msl"
echo ""
echo "To start Strapi:"
echo "  cd $HOME/Documents/strapi-msl"
echo "  npm run develop"
echo ""
echo "Then:"
echo "1. Open http://localhost:1337/admin"
echo "2. Create your admin account"
echo "3. Follow the setup guide in:"
echo "   $HOME/Documents/mslassistant/QUICK_START.md"
echo ""
echo "Open another terminal for your Next.js app:"
echo "  cd $HOME/Documents/mslassistant"
echo "  npm run dev"
echo ""
