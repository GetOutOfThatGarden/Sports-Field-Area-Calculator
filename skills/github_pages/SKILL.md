---
name: github_pages
description: Guidelines for deploying Vite/React applications to GitHub Pages, handling base paths, and configuring GitHub Actions workflows.
---

# GitHub Pages Deployment Guidelines

When deploying a Vite/React application to GitHub Pages, you must configure both the Vite build settings and the GitHub Actions workflow correctly to avoid 404 errors and build failures.

## Workflow

### 1. Vite Configuration (Base Path)
By default, Vite assumes the application is hosted at the root of a domain (e.g., `https://username.github.io/`). If the app is hosted in a repository sub-directory (e.g., `https://username.github.io/repo-name/`), the assets will return 404 Not Found errors.

**Action:** Update `vite.config.ts` to include the `base` property matching the repository name.

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({mode}) => {
  return {
    // MUST match the GitHub repository name exactly, including the trailing slash
    base: '/<repository-name>/', 
    plugins: [react()],
    // ...
  }
})
```

### 2. GitHub Actions Workflow
GitHub Pages needs to serve the built `dist` folder, not the raw source code. Create a workflow file at `.github/workflows/deploy.yml`.

**Critical Fixes to Remember:**
* **Node Version:** Use Node 24 to avoid deprecation warnings from older GitHub Actions runners (Node 20 is deprecated).
* **Dependencies:** Use `npm install` instead of `npm ci` if the repository does not have a `package-lock.json` committed. `npm ci` will fail without a lockfile.

**Template:**
Copy the template from `assets/deploy.yml` in this skill's directory and place it in the project at `.github/workflows/deploy.yml`.

### 3. GitHub Repository Settings
After pushing the code, the repository settings must be manually configured to use the workflow:
1. Go to **Settings** > **Pages**.
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
