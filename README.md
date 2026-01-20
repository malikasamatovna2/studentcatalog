# Student Catalog SPA

This is a small React single-page application that displays a catalog of students and a detail page per student.

How to run

```bash
npm install
npm start
```

Notes

- Pagination / "See more": The list initially shows the first 10 students (`visibleCount` state in `src/components/StudentList.jsx`). Clicking the "See more" button sets `visibleCount` to 20 so the remaining students are shown; after that the button is disabled.
- Navigation to detail page: Implemented with `react-router-dom`. Each `StudentCard` links to `/students/:id`. The `StudentDetail` component reads `:id` via `useParams`, finds the student in the imported array and displays all fields. A "Back" button uses `useNavigate(-1)` and a "Back to list" link returns to the main route.

Project files of interest:

- `src/data/students.js` — the local student array (20 items).
- `src/components/StudentList.jsx` — catalog with Bootstrap grid and "See more".
- `src/components/StudentCard.jsx` — individual card.
- `src/components/StudentDetail.jsx` — detail view.
- `src/App.jsx` — routing.

Deployment

You can push this repository to GitHub and deploy to Vercel (automatic for React apps).

Publishing to GitHub

Option A — (recommended) use the included PowerShell or Bash helper scripts:

PowerShell (Windows):

```powershell
# run from project root
./publish-to-github.ps1
# or provide repo name and visibility
./publish-to-github.ps1 -RepoName "yourusername/student-catalog-spa" -Visibility public
```

Bash (macOS / Linux / WSL):

```bash
# make the script executable first
chmod +x publish-to-github.sh
./publish-to-github.sh yourusername/student-catalog-spa
```

These scripts will initialize a git repo (if needed), make an initial commit and — if you have the GitHub CLI (`gh`) installed and authenticated — create a GitHub repository and push.

Option B — manual commands:

```bash
git init
git add .
git commit -m "Initial commit: Student Catalog SPA"
git branch -M main
# create remote repo on GitHub (via web) and then:
git remote add origin https://github.com/YOUR_USERNAME/student-catalog-spa.git
git push -u origin main
```

If you prefer, you can also use `gh repo create` to automate repo creation if `gh` is installed and authenticated.
