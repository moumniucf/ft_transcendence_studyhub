#!/bin/bash
set -e

PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
GOINFRE="$HOME/goinfre"
DEPS_DIR="$GOINFRE/nestPractice-deps"

# Check requirements
if [ ! -d "$GOINFRE" ] || [ ! -w "$GOINFRE" ]; then
    echo "Error: goinfre is missing or not writable."
    exit 1
fi

if [ ! -f "$PROJECT_DIR/package.json" ] || \
   [ ! -f "$PROJECT_DIR/package-lock.json" ]; then
    echo "Error: package.json or package-lock.json is missing."
    exit 1
fi

echo "Removing previous temporary dependencies..."
rm -rf -- "$DEPS_DIR"
mkdir -p "$DEPS_DIR"

echo "Copying package files to goinfre..."
cp "$PROJECT_DIR/package.json" \
   "$PROJECT_DIR/package-lock.json" "$DEPS_DIR/"

echo "Installing dependencies in goinfre..."
cd "$DEPS_DIR"
npm ci

echo "Reconnecting project to goinfre..."
rm -rf -- "$PROJECT_DIR/node_modules"
ln -s "$DEPS_DIR/node_modules" "$PROJECT_DIR/node_modules"

echo "Done! Dependencies installed and linked successfully."
