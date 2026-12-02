# UI Garden — Coding Assignment 13

**Student:** Harmanpreet Kaur  
**Project:** React UI component library from Assignment 12  
**Port:** `127.0.0.1:8018`

## Requirements

- Production React build served by Nginx in Docker.
- Docker container named `kaur_harmanpreet_coding_assignment13`.
- Container working directory `/kaur_harmanpreet_ui_garden_build_checks`.
- Husky pre-commit checks: Prettier, ESLint, and all automated tests.
- GitHub Actions repeats all checks on every push and pull request, plus the production build.

## Prerequisites

Node.js 22, npm, Git, Docker Desktop (running), and PowerShell or terminal.

## Setup on Windows PowerShell

Open this folder in VS Code and run:

```powershell
.\setup-and-test.ps1
```

This initializes Git if needed, installs dependencies (updating `package-lock.json`), sets up Husky, formats the existing project, then runs all checks and a production build. Do **not** submit unless the commands succeed.

Or run manually:

```powershell
git init
npm install --legacy-peer-deps
npm run format
npm run format:check
npm run lint
npm run test:ci
npm run build
```

## Run the production Docker container

```powershell
docker build -t assignment13-ui-garden .
docker run -d --name kaur_harmanpreet_coding_assignment13 -p 8018:8018 assignment13-ui-garden
```

Open **http://127.0.0.1:8018**. To check logs, use `docker logs kaur_harmanpreet_coding_assignment13`. If the container already exists, stop/remove it before running again: `docker rm -f kaur_harmanpreet_coding_assignment13`.

## Husky pre-commit checks

`.husky/pre-commit` runs these in order:

1. `npm run format:check` — verifies Prettier formatting.
2. `npm run lint` — checks ESLint rules.
3. `npm run test:ci` — runs all Jest/React Testing Library tests once.

Any nonzero exit code blocks the local commit. To demonstrate, introduce a formatting error, stage it, and attempt a commit; restore the file afterward. Avoid using `git commit --no-verify`.

## GitHub Actions CI/CD

`.github/workflows/quality-checks.yml` triggers on **push** and **pull_request**. It checks out code, installs Node 22 and dependencies, then runs Prettier, ESLint, tests, and a production build. Failures show a red ❌ status in the GitHub **Actions** tab. A failing workflow is reported, but preventing merges requires configuring branch protection/rulesets in GitHub.

## Push to GitHub

Create an **empty** repository in your own GitHub account. From this project folder:

```powershell
git add .
git commit -m "Complete Assignment 13 quality checks and Docker deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/assignment13-ui-garden.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username. If a remote already exists, check `git remote -v` and update it rather than adding a duplicate. Open the Actions tab and verify the latest run passes.

## Submission to LEARN

Upload a ZIP of the project source (exclude `node_modules`, `build`, and `.git`) and include your working GitHub repository link. Click **Submit**, then confirm the receipt. Demonstrate the Docker app at port 8018, Husky hook, Prettier, ESLint, tests, GitHub Actions, and README.

## Assignment 12 component library

The React component library contains reusable UI components and Storybook examples. Components and tests are located in `src/components/`, with application integration in `src/App.tsx`.
