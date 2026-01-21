# 🚀 GitHub Setup Guide

Step-by-step guide to push this project to GitHub.

---

## 📋 Pre-requisites

1. **GitHub Account**: Create one at https://github.com
2. **Git Installed**: Check with `git --version`

---

## 🔧 Step-by-Step Instructions

### 1. Create a New Repository on GitHub

1. Go to https://github.com/new
2. **Repository name**: `insightt-todo-app` (or your preferred name)
3. **Description**: "Full-stack task management app with React, Express, TypeScript, and Auth0"
4. **Visibility**: Choose Public or Private
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

---

### 2. Initialize Git in Your Project

Open your terminal in the project root directory:

```bash
# Navigate to project root
cd c:\Users\kevjo\.gemini\antigravity\scratch\my-todo-app

# Initialize git (if not already done)
git init

# Create .gitignore file
```

---

### 3. Create `.gitignore` File

Create a file named `.gitignore` in the project root with this content:

```gitignore
# Dependencies
node_modules/
.pnpm-store/

# Environment variables
.env
.env.local
.env.*.local

# Build outputs
dist/
build/
*.tsbuildinfo

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log
npm-debug.log*
pnpm-debug.log*

# Testing
coverage/
.nyc_output/

# Cypress
cypress/videos/
cypress/screenshots/

# Misc
.cache/
temp/
tmp/
```

---

### 4. Configure Git (First Time Only)

```bash
# Set your name and email
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

---

### 5. Add and Commit Files

```bash
# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Full-stack To-Do app with Auth0, React, Express, TypeScript"
```

---

### 6. Link to GitHub Repository

Replace `YOUR_USERNAME` and `REPO_NAME` with your actual GitHub username and repository name:

```bash
# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Verify remote
git remote -v
```

---

### 7. Push to GitHub

```bash
# Push to main branch
git branch -M main
git push -u origin main
```

---

## ✅ Verification

1. Go to your GitHub repository URL
2. Refresh the page
3. You should see all your project files

---

## 🔒 Important: Protecting Sensitive Data

### ⚠️ Never Commit `.env` Files

Your `.env` files contain sensitive information (API keys, database URIs).

**If you accidentally committed `.env`:**

```bash
# Remove from git tracking
git rm --cached packages/server/.env
git rm --cached packages/client/.env

# Commit the removal
git commit -m "Remove .env files from tracking"
git push
```

### 📝 Create `.env.example` Templates

Instead of `.env`, commit example files:

**`packages/server/.env.example`:**
```env
MONGO_URI=your_mongodb_connection_string_here
AUTH0_AUDIENCE=http://localhost:4000/
AUTH0_ISSUER_URL=https://your-domain.auth0.com/
FRONTEND_URL=http://localhost:5173
```

**`packages/client/.env.example`:**
```env
VITE_API_URL=http://localhost:4000/api
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your_client_id_here
VITE_AUTH0_AUDIENCE=http://localhost:4000/
```

Then commit these examples:
```bash
git add packages/server/.env.example
git add packages/client/.env.example
git commit -m "Add environment variable templates"
git push
```

---

## 📚 Additional Git Commands

### Create a New Branch
```bash
git checkout -b feature/new-feature
```

### Push a Branch
```bash
git push origin feature/new-feature
```

### Update from Remote
```bash
git pull origin main
```

### Check Status
```bash
git status
```

### View Commit History
```bash
git log --oneline
```

---

## 🎥 For Your Technical Test Submission

### Make Your Repository Public

1. Go to your repository on GitHub
2. Click **Settings**
3. Scroll to **Danger Zone**
4. Click **Change visibility**
5. Select **Public**
6. Confirm the action

### Add a Description

1. Go to your repository main page
2. Click **⚙️ Settings** (top right of the code section)
3. Add description: "Full-stack To-Do App - Technical Test: React, Express, TypeScript, MongoDB, Auth0"
4. Add topics: `react`, `typescript`, `express`, `mongodb`, `auth0`, `full-stack`

### Create a Release (Optional)

1. Go to **Releases** (right sidebar)
2. Click **Create a new release**
3. Tag: `v1.0.0`
4. Title: "Technical Test Submission"
5. Description: Brief summary of the project
6. Click **Publish release**

---

## 📧 Share Your Repository

Send this to the recruiter:

```
Hi [Recruiter Name],

I've completed the technical test for the Full Stack Developer position.

Repository: https://github.com/YOUR_USERNAME/REPO_NAME
Live Demo (if deployed): [URL]

The README includes detailed setup instructions, architecture overview, and testing guide.

Tech Stack:
- Frontend: React + TypeScript + Vite + Material UI
- Backend: Express + TypeScript + MongoDB + Mongoose
- Auth: Auth0 JWT
- Testing: Jest (unit) + Cypress (E2E)
- Monorepo: pnpm workspaces

All requirements from the technical test have been implemented, including:
- 4-state task machine (PENDING → IN_PROGRESS → DONE → ARCHIVED)
- Idempotent mark-as-done endpoint
- Concurrency handling
- API activity logging
- Comprehensive tests

Looking forward to your feedback!

Best regards,
[Your Name]
```

---

## 🆘 Troubleshooting

### Authentication Failed
```bash
# Use personal access token instead of password
# Generate at: https://github.com/settings/tokens
```

### Large Files Error
```bash
# Remove large files from history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch PATH_TO_LARGE_FILE" \
  --prune-empty --tag-name-filter cat -- --all
```

### Permission Denied
```bash
# Set up SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"
# Then add ~/.ssh/id_ed25519.pub to GitHub
```

---

## ✅ Final Checklist

- [ ] `.gitignore` file created
- [ ] All sensitive data excluded (`.env` files)
- [ ] `.env.example` files created
- [ ] README.md is complete and clear
- [ ] Repository is public (for submission)
- [ ] All code is committed
- [ ] Pushed to GitHub successfully
- [ ] Repository URL shared with recruiter

---

**Good luck with your submission! 🚀**
