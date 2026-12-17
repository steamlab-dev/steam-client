#!/bin/bash

# Packs the built npm tarball into an isolated temp project and runs CJS + ESM smoke tests.

set -euo pipefail

ROOT_DIR=$(pwd)
TEST_DIR=""
TARBALL=""

cleanup() {
  cd "$ROOT_DIR" || true
  if [ -n "$TEST_DIR" ] && [ -d "$TEST_DIR" ]; then
    rm -rf "$TEST_DIR"
  fi
  if [ -n "$TARBALL" ] && [ -f "$ROOT_DIR/$TARBALL" ]; then
    rm -f "$ROOT_DIR/$TARBALL"
  fi
}

trap cleanup EXIT

echo -e "\n🔨 Building package..."
npm run build

echo "📦 Packing package..."
TARBALL=$(npm pack --quiet | tail -n 1)

echo "📋 Creating test directory..."
TEST_DIR=$(mktemp -d)
cd "$TEST_DIR"

echo "🧪 Setting up test project..."
npm init -y > /dev/null

echo "📥 Installing packed package..."
npm install "$ROOT_DIR/$TARBALL" --ignore-scripts

echo -e "✅ Running package tests (CJS + ESM)..."
cp "$ROOT_DIR/scripts/test-package.ts" ./test.ts
"$ROOT_DIR/node_modules/.bin/tsx" test.ts
node --input-type=module -e 'import { SteamClient, ProtoManager } from "@steamlab/steam-client"; if (typeof SteamClient !== "function" || typeof ProtoManager !== "function") { console.error("❌ ESM export check failed"); process.exit(1); } console.log("✅ Native ESM import verified");'
echo -e "🎉 All package tests passed!"
echo "✨ Package test complete!"
