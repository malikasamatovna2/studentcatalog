param(
  [string]$RepoName = "",
  [ValidateSet("public","private")][string]$Visibility = "public"
)

# Check for git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  Write-Error "Git is not installed or not available in PATH. Please install Git: https://git-scm.com/downloads"
  exit 1
}

# Initialize repo if needed
if (-not (Test-Path .git)) {
  git init
}

# Commit changes
git add .
try {
  git commit -m "Initial commit: Student Catalog SPA" -q
} catch {
  Write-Host "No changes to commit or commit failed (this is fine if already committed)."
}

# Use GitHub CLI if available
if (Get-Command gh -ErrorAction SilentlyContinue) {
  if (-not $RepoName) {
    $RepoName = Read-Host "Enter GitHub repo name (example: yourusername/student-catalog-spa)"
  }
  gh repo create $RepoName --$Visibility --source=. --remote=origin --push
} else {
  Write-Host "\nGitHub CLI (gh) not found. To finish publishing, create a repository on GitHub web and then run the following commands locally:" -ForegroundColor Yellow
  if (-not $RepoName) { $RepoName = Read-Host "Enter repository name (e.g. student-catalog-spa)" }
  Write-Host "\n# Example commands to run after creating the repo on GitHub:" -ForegroundColor Green
  Write-Host "git remote add origin https://github.com/<YOUR_USERNAME>/$RepoName.git"
  Write-Host "git branch -M main"
  Write-Host "git push -u origin main"
}
