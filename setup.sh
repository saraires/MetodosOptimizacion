#!/bin/bash

# Script de instalación y ejecución de OptiSarai

echo "╔═══════════════════════════════════════════════╗"
echo "║    OptiSarai - Métodos de Optimización       ║"
echo "║         Installation & Setup Script          ║"
echo "╚═══════════════════════════════════════════════╝"
echo ""

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js installation
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo -e "${YELLOW}Please install Node.js 16+ from https://nodejs.org/${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js is installed${NC} ($(node --version))"

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed!${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm is installed${NC} ($(npm --version))"
echo ""

# Install dependencies
echo -e "${YELLOW}📦 Installing dependencies...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Installation failed!${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
echo ""

# Display available commands
echo -e "${GREEN}╔════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║     Available Commands:                    ║${NC}"
echo -e "${GREEN}╠════════════════════════════════════════════╣${NC}"
echo -e "${GREEN}║ npm run dev     - Start development server ║${NC}"
echo -e "${GREEN}║ npm run build   - Build for production     ║${NC}"
echo -e "${GREEN}║ npm run preview - Preview production build ║${NC}"
echo -e "${GREEN}║ npm run lint    - Run ESLint checker       ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════╝${NC}"
echo ""

# Ask to start dev server
read -p "Do you want to start the development server? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${YELLOW}🚀 Starting development server...${NC}"
    npm run dev
fi
