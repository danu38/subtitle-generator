# GitHub Repository Setup Guide

This guide will help you push your AI Subtitle Generator project to GitHub.

## Prerequisites

- Git installed on your computer
- A GitHub account (https://github.com/danu38)

## Steps to Push to GitHub

### Step 1: Create a New Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `subtitle-generator`
3. Description: `An intelligent React-based application that automatically generates subtitles from video and audio files using speech recognition technology.`
4. Choose **Public** (recommended) or **Private**
5. **DO NOT** check "Initialize this repository with a README" (we already have one)
6. **DO NOT** add .gitignore or license (we already have these)
7. Click **"Create repository"**

### Step 2: Add Remote Repository

After creating the repository on GitHub, run these commands in your terminal:

```bash
cd subtitle-generator
git remote add origin https://github.com/danu38/subtitle-generator.git
```

### Step 3: Push Your Code

Push your code to GitHub:

```bash
git branch -M main
git push -u origin main
```

If prompted, enter your GitHub credentials.

### Step 4: Verify

Visit your repository at: https://github.com/danu38/subtitle-generator

You should see all your files, including the README with badges!

## Alternative: Using GitHub CLI

If you have GitHub CLI installed, you can create and push in one step:

```bash
cd subtitle-generator
gh repo create subtitle-generator --public --source=. --remote=origin --push
```

## Next Steps

### Enable GitHub Pages (Optional)

To deploy your app to GitHub Pages:

1. Go to your repository settings
2. Navigate to "Pages" in the left sidebar
3. Under "Source", select the branch you want to deploy (usually `main`)
4. Click "Save"
5. Your app will be available at: `https://danu38.github.io/subtitle-generator/`

Note: You may need to update the `package.json` with a homepage field:
```json
"homepage": "https://danu38.github.io/subtitle-generator"
```

And install gh-pages:
```bash
npm install --save-dev gh-pages
```

Add these scripts to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Then deploy with:
```bash
npm run deploy
```

### Add Topics/Tags

Go to your repository on GitHub and add relevant topics like:
- react
- javascript
- subtitle-generator
- speech-recognition
- web-speech-api
- video-editor
- accessibility

### Star Your Own Repository

Give your project a star to show it's active!

## Troubleshooting

### Authentication Issues

If you have trouble with authentication:

**Option 1: HTTPS with Personal Access Token**
1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate a new token with `repo` scope
3. Use the token as your password when prompted

**Option 2: SSH**
```bash
git remote set-url origin git@github.com:danu38/subtitle-generator.git
```

### Already Exists Error

If the repository already exists:
```bash
git remote remove origin
git remote add origin https://github.com/danu38/subtitle-generator.git
git push -u origin main
```

## Additional Files to Commit

If you make any changes, commit and push them:

```bash
git add .
git commit -m "Update documentation"
git push
```

## Need Help?

- GitHub Docs: https://docs.github.com
- Git Docs: https://git-scm.com/doc

---

Happy coding!
