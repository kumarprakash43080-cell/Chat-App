#!/bin/bash
# Install dependencies
npm ci

# Build the application
npm run build

# Output success message
echo "Build completed successfully!" 