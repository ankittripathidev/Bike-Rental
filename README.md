# Deploy Static Website to GitHub Pages

Follow these steps to deploy a static website using GitHub Actions.

### Step 1: Create GitHub Actions Workflow

Create a file:

`.github/workflows/deploy.yml`

Add the GitHub Pages deployment workflow.

### Step 2: Configure GitHub Pages

1. Open your GitHub repository.
2. Go to **Settings**.
3. Select **Pages** from the sidebar.
4. Under **Build and deployment**:
   - **Source:** Select `GitHub Actions`.

### Step 3: Push Your Code

Push your website code and workflow file to the `main` branch.

```bash
git add .
git commit -m "Deploy static website"
git push origin main
```

### Step 4: Check Deployment

1. Go to the **Actions** tab.
2. Open the `Deploy Static-Application` workflow.
3. Wait for the deployment to complete successfully.
4. Go to **Settings → Pages** to find your website URL.

### Important

- Keep `index.html` in the deployment folder.
- The workflow runs automatically on every push to `main`.
- You can also deploy manually using **Actions → Run workflow**.

**Your static website is now live on GitHub Pages!**