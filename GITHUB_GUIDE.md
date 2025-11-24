# GitHub Push Guide

## Step-by-Step Instructions to Push to GitHub

### 1. Create a New Repository on GitHub

1. Go to **https://github.com** and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the details:
   - **Repository name**: `file-conversion-backend` (or your preferred name)
   - **Description**: `Production-ready file conversion API with modern web interface`
   - **Visibility**: Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have them)
4. Click **"Create repository"**

### 2. Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

#### If you haven't set up Git user yet:
```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

#### Connect to GitHub repository:
```powershell
# Add the remote repository (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/file-conversion-backend.git

# Verify the remote was added
git remote -v

# Rename branch to main (GitHub standard)
git branch -M main

# Push to GitHub
git push -u origin main
```

### 3. Alternative: Use GitHub Desktop (Easier)

1. Download **GitHub Desktop**: https://desktop.github.com/
2. Open GitHub Desktop
3. Click **File** → **Add Local Repository**
4. Browse to `C:\Users\Org\Desktop\Mp3`
5. Click **Publish repository** → Choose name and visibility
6. Done! ✅

### 4. Verify the Upload

1. Go to your repository on GitHub
2. You should see all files:
   - ✅ README.md (with badges and documentation)
   - ✅ Backend code (src/)
   - ✅ Frontend code (public/)
   - ✅ Docker files
   - ✅ LICENSE
   - ✅ Package.json

## Quick Command Reference

### Push Changes After Making Updates

```powershell
# Check what changed
git status

# Stage all changes
git add .

# Commit with a message
git commit -m "Description of your changes"

# Push to GitHub
git push
```

### Common Git Commands

```powershell
# View commit history
git log --oneline

# View changes
git diff

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes from GitHub
git pull

# View remote repositories
git remote -v
```

## Authentication

### Option 1: Personal Access Token (Recommended)

When Git asks for password:
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scopes: `repo` (Full control of private repositories)
4. Copy the token
5. Use it as your password when pushing

### Option 2: SSH Keys

```powershell
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub: Settings → SSH and GPG keys → New SSH key
```

Then use SSH URL:
```powershell
git remote set-url origin git@github.com:YOUR_USERNAME/file-conversion-backend.git
```

## What Gets Pushed to GitHub?

### ✅ Included (Public)
- All source code (src/, public/)
- Configuration files (package.json, Dockerfile, etc.)
- Documentation (README.md, guides)
- LICENSE file

### ❌ Excluded (.gitignore)
- `node_modules/` (dependencies - reinstalled via npm install)
- `.env` files (secrets and local config)
- `uploads/` (temporary user files)
- `package-lock.json` (can be regenerated)
- IDE files (.vscode/, .idea/)
- Logs and temp files

## Repository Setup Tips

### Add Repository Topics (Tags)
On GitHub repository page:
- Click the ⚙️ gear icon next to "About"
- Add topics: `file-conversion`, `nodejs`, `express`, `docker`, `api`, `ffmpeg`, `webp`, `pdf-converter`

### Enable GitHub Pages (Optional)
For frontend only:
1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` → `/public` folder
4. Your frontend will be available at: `https://yourusername.github.io/file-conversion-backend/`

### Add Badges to README
GitHub automatically generates:
- Stars ⭐
- Forks 🍴
- Issues 🐛
- Pull Requests 🔀

### Protect Main Branch (Optional)
Settings → Branches → Add rule:
- Require pull request reviews before merging
- Require status checks to pass

## Updating Your Repository

After making changes:

```powershell
# 1. Check status
git status

# 2. Stage changes
git add .

# 3. Commit
git commit -m "Add new feature / Fix bug / Update docs"

# 4. Push to GitHub
git push
```

## Cloning on Another Machine

To download your repository on another computer:

```powershell
git clone https://github.com/YOUR_USERNAME/file-conversion-backend.git
cd file-conversion-backend
npm install
copy .env.example .env
npm start
```

## Collaboration

### For Contributors

1. **Fork** the repository on GitHub
2. **Clone** their fork locally
3. Create a **branch** for changes
4. Make changes and **commit**
5. **Push** to their fork
6. Open a **Pull Request** to your main repository

### Review Pull Requests
GitHub → Pull Requests tab:
- Review code changes
- Leave comments
- Approve or request changes
- Merge when ready

## Troubleshooting

### "Permission denied" error
- Use HTTPS URL with Personal Access Token
- Or set up SSH keys

### "Repository not found"
- Check the remote URL: `git remote -v`
- Ensure you have access to the repository

### "Merge conflicts"
1. Pull latest changes: `git pull`
2. Resolve conflicts in files
3. Stage resolved files: `git add .`
4. Commit: `git commit -m "Resolve merge conflicts"`
5. Push: `git push`

### Large files error
GitHub has 100MB file size limit:
- Use Git LFS for large files
- Or exclude from repository

## Next Steps After Pushing

1. ✅ Add repository description and website URL on GitHub
2. ✅ Add topics/tags for discoverability
3. ✅ Create GitHub Actions for CI/CD (optional)
4. ✅ Set up branch protection rules
5. ✅ Invite collaborators (if team project)
6. ✅ Create issues for future features/bugs
7. ✅ Add a CONTRIBUTING.md guide

## Example GitHub Actions (Optional)

Create `.github/workflows/test.yml`:

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
```

---

**Ready to push?** Follow steps 1-2 above to push your code to GitHub! 🚀
