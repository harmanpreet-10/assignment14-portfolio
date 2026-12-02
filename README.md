# Developer Portfolio - Assignment 14

## Student Information

- Name: Harmanpreet Kaur
- Program: Full Stack Web Development
- Institution: Red River College Polytechnic
- Assignment: 14 - Developer Portfolio

## Project Overview

A responsive developer portfolio built using React,
TypeScript and reusable UI components from Assignment 13.

## Portfolio Pages

- Home
- Work
- Skills
- Resources
- Developer Setup

## Technologies

- React
- TypeScript
- CSS
- React Router
- Storybook
- Docker
- Nginx
- ESLint
- Prettier
- Husky
- GitHub Actions

## Docker Setup

Build the Docker image:

```bash
docker build -t harmanpreet-portfolio .
```

Run the container:

```bash
docker run -d --name kaur_harmanpreet_coding_assignment14 -p 5575:8083 harmanpreet-portfolio
```

Open http://localhost:5575 in your browser.

- Host port: 5575
- Internal Nginx port: 8083
- Working directory: /kaur_harmanpreet_final_site
- Container name: kaur_harmanpreet_coding_assignment14

## Local Development

```bash
npm ci --legacy-peer-deps
npm start
```

## Code Quality and Testing

```bash
npm run format:check
npm run lint
npm run test:ci
npx tsc --noEmit
npm run build
```

All 29 unit tests across 14 test suites passed locally.

Husky automatically checks formatting, linting and tests
before each commit.

## Storybook

```bash
npm run storybook
```

Build Storybook:

```bash
npm run build-storybook
```

## Continuous Integration

GitHub Actions is configured to automate formatting,
linting, TypeScript checks, unit testing, production
builds and Docker builds.

## GitHub Repository

https://github.com/harmanpreet-10/assignment14-portfolio

## Author

Harmanpreet Kaur - 2026
