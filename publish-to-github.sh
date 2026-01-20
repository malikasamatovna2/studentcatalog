#!/usr/bin/env bash
set -e

REPO_NAME="$1"
VISIBILITY="public"

if ! command -v git >/dev/null 2>&1; then
  echo "git is not installed or not available in PATH. Install git: https://git-scm.com/downloads"
  exit 1
fi

if [ ! -d .git ]; then
  git init
fi

git add . || true
git commit -m "Initial commit: Student Catalog SPA" || echo "No changes to commit"

if command -v gh >/dev/null 2>&1; then
  if [ -z "$REPO_NAME" ]; then
    read -p "Enter GitHub repo name (example: yourusername/student-catalog-spa): " REPO_NAME
  fi
  gh repo create "$REPO_NAME" --$VISIBILITY --source=. --remote=origin --push
else
  echo "\nGitHub CLI (gh) not found. Create a repository on GitHub then run:" 
  echo "git remote add origin https://github.com/<YOUR_USERNAME>/$REPO_NAME.git"
  echo "git branch -M main"
  echo "git push -u origin main"
fi
