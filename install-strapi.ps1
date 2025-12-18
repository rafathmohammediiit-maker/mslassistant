# Strapi Installation Script for PowerShell
# This script automates the Strapi installation process

param(
    [switch]$Force = $false
)

# Colors
$colors = @{
    Green  = "`e[32m"
    Yellow = "`e[33m"
    Red    = "`e[31m"
    Blue   = "`e[34m"
    Reset  = "`e[0m"
}

Write-Host ""
Write-Host "$($colors.Blue)========================================$($colors.Reset)"
Write-Host "$($colors.Blue)  Strapi Installation - MSL Assistant$($colors.Reset)"
Write-Host "$($colors.Blue)========================================$($colors.Reset)"
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "$($colors.Green)✓$($colors.Reset) Node.js version: $nodeVersion"
} catch {
    Write-Host "$($colors.Red)✗ Error: Node.js is not installed$($colors.Reset)"
    Write-Host "Please install Node.js from https://nodejs.org/"
    exit 1
}

Write-Host ""

# Navigate to Documents
$documentsPath = [Environment]::GetFolderPath("MyDocuments")
Push-Location $documentsPath

# Check if strapi-msl exists
if ((Test-Path "strapi-msl") -and -not $Force) {
    Write-Host "$($colors.Yellow)⚠ strapi-msl directory already exists$($colors.Reset)"
    $response = Read-Host "Continue with existing directory? (y/n)"
    if ($response -ne 'y') {
        Write-Host "Cancelled"
        exit 0
    }
} elseif (-not (Test-Path "strapi-msl")) {
    Write-Host "Creating strapi-msl directory..."
    New-Item -ItemType Directory -Path "strapi-msl" | Out-Null
    Write-Host "$($colors.Green)✓ Created strapi-msl directory$($colors.Reset)"
}

Write-Host ""
Write-Host "$($colors.Blue)========================================$($colors.Reset)"
Write-Host "$($colors.Blue)  Installing Strapi...$($colors.Reset)"
Write-Host "$($colors.Blue)========================================$($colors.Reset)"
Write-Host ""

Set-Location "strapi-msl"

Write-Host "Running: npm create strapi-app@latest . -- --quickstart"
Write-Host "This may take a few minutes..."
Write-Host ""

try {
    npm create strapi-app@latest . -- --quickstart
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "$($colors.Blue)========================================$($colors.Reset)"
        Write-Host "$($colors.Green)✓ Strapi Installation Complete!$($colors.Reset)"
        Write-Host "$($colors.Blue)========================================$($colors.Reset)"
        Write-Host ""
        Write-Host "Your Strapi project is ready in:"
        Write-Host "$((Get-Location).Path)"
        Write-Host ""
        Write-Host "To start Strapi:"
        Write-Host "  cd '$(Get-Location)'"
        Write-Host "  npm run develop"
        Write-Host ""
        Write-Host "Then:"
        Write-Host "1. Open http://localhost:1337/admin"
        Write-Host "2. Create your admin account"
        Write-Host "3. Follow the setup guide in:"
        Write-Host "   $documentsPath\mslassistant\QUICK_START.md"
        Write-Host ""
        Write-Host "Open another terminal for your Next.js app:"
        Write-Host "  cd $documentsPath\mslassistant"
        Write-Host "  npm run dev"
        Write-Host ""
    } else {
        throw "Installation failed with exit code $($LASTEXITCODE)"
    }
} catch {
    Write-Host ""
    Write-Host "$($colors.Red)✗ Error: Strapi installation failed$($colors.Reset)"
    Write-Host "$($colors.Red)$($_)$($colors.Reset)"
    exit 1
}

Pop-Location
