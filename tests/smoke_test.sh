#!/usr/bin/env bash
set -euo pipefail

required_paths=(
  ".gitkeep"
  "README.md"
  "src"
  "tests"
  "config"
  "docs"
  "scripts"
  "Makefile"
)

for path in "${required_paths[@]}"; do
  if [[ ! -e "$path" ]]; then
    echo "Missing required scaffold path: $path"
    exit 1
  fi
done

echo "Scaffold smoke test passed."
