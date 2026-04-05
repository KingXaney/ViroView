#!/bin/bash
export PATH="/opt/homebrew/bin:/opt/homebrew/Cellar/node/24.1.0/bin:$PATH"
cd /Users/sheelshah/viroview
exec npx vite --port 5173
