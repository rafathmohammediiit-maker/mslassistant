#!/bin/bash

# MSL Assistant - Strapi Installation & Setup Script
# For Mac and Linux systems

set -e  # Exit on error

echo ""
echo "================================"
echo "🚀 MSL ASSISTANT - STRAPI SETUP"
echo "================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${BLUE}📋 Checking Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not found. Please install from: https://nodejs.org${NC}"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}✅ Node.js $NODE_VERSION${NC}"
echo ""

# Check npm
echo -e "${BLUE}📋 Checking npm...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm not found. Please install Node.js${NC}"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo -e "${GREEN}✅ npm $NPM_VERSION${NC}"
echo ""

# Get current directory
CURRENT_DIR=$(pwd)
PARENT_DIR=$(dirname "$CURRENT_DIR")
STRAPI_DIR="$PARENT_DIR/strapi-msl"

echo -e "${BLUE}📦 Creating Strapi project...${NC}"
echo "Location: $STRAPI_DIR"
echo ""

# Create Strapi app
if [ -d "$STRAPI_DIR" ]; then
    echo -e "${YELLOW}⚠️  Directory exists. Using existing installation...${NC}"
else
    echo "This will take 3-5 minutes..."
    cd "$PARENT_DIR"
    npm create strapi-app@latest strapi-msl -- --quickstart
fi

echo ""
echo -e "${GREEN}✅ Installation Complete!${NC}"
echo ""
echo "================================"
echo "📖 NEXT STEPS"
echo "================================"
echo ""
echo "1️⃣  Open QUICK_START.md:"
echo "   cd $CURRENT_DIR"
echo "   cat QUICK_START.md"
echo ""
echo "2️⃣  Start Strapi (in a new terminal):"
echo "   cd $STRAPI_DIR"
echo "   npm run develop"
echo ""
echo "3️⃣  Follow QUICK_START.md to:"
echo "   ✓ Create content types"
echo "   ✓ Add sample data"
echo "   ✓ Configure API permissions"
echo ""
echo "4️⃣  Start Next.js (in another terminal):"
echo "   cd $CURRENT_DIR"
echo "   npm run dev"
echo ""
echo "================================"
echo "📚 DOCUMENTATION"
echo "================================"
echo ""
echo "Quick Start: QUICK_START.md (15 min setup)"
echo "Full Guide: INSTALLATION_GUIDE.md"
echo "Testing: STRAPI_TESTING_GUIDE.md"
echo "Reference: STRAPI_QUICK_REFERENCE.md"
echo ""
echo "================================"
echo "⏱️  TOTAL TIME: ~30 minutes"
echo "================================"
echo ""
echo -e "${GREEN}🎉 Strapi installed successfully!${NC}"
echo ""
echo "Next: Read QUICK_START.md"
echo ""