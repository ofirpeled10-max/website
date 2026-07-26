#!/bin/bash
# ── פריסה לאתר ב-Netlify ──
# הרצה ראשונה: bash deploy.sh
# מכאן ואילך לחצי פעמיים על הקובץ בפינדר

SITE_DIR="/Users/ofirpeled/Documents/muza bianale"

# חפש netlify CLI
NETLIFY=$(which netlify 2>/dev/null || echo "$(npm root -g)/netlify-cli/bin/netlify.js")

if [ ! -f "$NETLIFY" ] && ! command -v netlify &>/dev/null; then
  echo "מתקין Netlify CLI..."
  npm install -g netlify-cli
fi

echo "🚀 מעלה לאתר..."
cd "$SITE_DIR"
netlify deploy --dir="$SITE_DIR" --prod

echo ""
echo "✅ האתר עודכן בהצלחה!"
read -p "לחצי Enter לסגור..."
