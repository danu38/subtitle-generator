# Deploy to Render - Step by Step Guide

This guide will walk you through deploying your AI Subtitle Generator to Render for free!

## Why Render?

- Free static site hosting
- Automatic deployments from GitHub
- Custom domain support
- HTTPS included
- Easy setup (no credit card required for free tier)

## Prerequisites

1. GitHub repository created and pushed (follow SETUP_GITHUB.md first)
2. A Render account (free) - Sign up at https://render.com

## Deployment Steps

### Step 1: Sign Up / Log In to Render

1. Go to https://render.com
2. Click "Get Started for Free"
3. Sign up using your GitHub account (recommended) or email

### Step 2: Connect Your GitHub Repository

1. Once logged in, click "New +" in the top right
2. Select "Static Site"
3. Click "Connect GitHub" (if not already connected)
4. Authorize Render to access your GitHub repositories
5. Find and select `subtitle-generator` from your repositories

### Step 3: Configure Your Static Site

Render will auto-detect the configuration from `render.yaml`, but verify these settings:

**Basic Settings:**
- Name: `subtitle-generator` (or your preferred name)
- Branch: `main` (or `master`)
- Root Directory: Leave blank
- Build Command: `npm install && npm run build`
- Publish Directory: `build`

**Advanced Settings (Optional):**
- Auto-Deploy: `Yes` (automatically deploys when you push to GitHub)
- Pull Request Previews: `Enabled` (optional, creates preview for PRs)

### Step 4: Deploy

1. Click "Create Static Site"
2. Render will start building your app (this takes 2-5 minutes)
3. You can watch the build logs in real-time

### Step 5: Access Your Live App

Once the build completes:
- Your app will be live at: `https://subtitle-generator-xxxx.onrender.com`
- The exact URL will be shown in the Render dashboard
- Click on it to open your live app!

## After Deployment

### Update Your README

1. Copy your Render URL
2. Update the README.md file:
   ```markdown
   ## Live Demo

   [Click here to view live demo](https://your-app-name.onrender.com)
   ```

3. Commit and push:
   ```bash
   git add README.md
   git commit -m "Add live demo link"
   git push
   ```

### Add Custom Domain (Optional)

1. In Render dashboard, go to your static site
2. Click on "Settings"
3. Scroll to "Custom Domain"
4. Add your domain and follow DNS instructions

### Monitor Your Deployment

- Render dashboard shows:
  - Build logs
  - Deployment history
  - Traffic analytics
  - Error logs

## Automatic Updates

Every time you push to GitHub:
1. Render automatically detects the changes
2. Rebuilds your app
3. Deploys the new version
4. No manual intervention needed!

## Troubleshooting

### Build Failed

**Check build logs:**
1. Click on your static site in Render dashboard
2. Go to "Events" tab
3. Click on the failed build
4. Review error messages

**Common issues:**
- Missing dependencies: Make sure package.json is correct
- Build command error: Verify `npm run build` works locally
- Node version: Render uses Node 14+ by default

**Fix:**
```bash
# Test build locally first
npm install
npm run build
```

### App Not Loading

**Check these:**
1. Build completed successfully
2. Publish directory is set to `build`
3. Browser console for errors
4. Check if using HTTPS (required for Web Speech API)

### Web Speech API Not Working

The Web Speech API requires:
- HTTPS (Render provides this automatically)
- Chrome or Edge browser (best support)
- Microphone permissions

Render automatically provides HTTPS, so the API should work perfectly!

## Alternative Deployment Options

If you prefer other platforms:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
1. Go to https://app.netlify.com
2. Drag and drop your `build` folder
3. Or connect GitHub repository

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json: "homepage": "https://danu38.github.io/subtitle-generator"
npm run deploy
```

## Cost

Render Free Tier includes:
- 100 GB bandwidth/month
- Automatic SSL
- Continuous deployment from Git
- Completely free - no credit card required

Perfect for personal projects and portfolios!

## Environment Variables (If Needed Later)

If you add API keys in the future:

1. In Render dashboard → Your site → Environment
2. Click "Add Environment Variable"
3. Add key-value pairs
4. Save and redeploy

Example:
```
REACT_APP_API_KEY=your_api_key_here
```

## Support

- Render Docs: https://render.com/docs/static-sites
- Render Community: https://community.render.com
- GitHub Issues: https://github.com/danu38/subtitle-generator/issues

## Next Steps

1. Share your live URL on LinkedIn, Twitter, etc.
2. Add the URL to your portfolio
3. Get feedback from users
4. Iterate and improve!

---

Congratulations! Your app is now live and accessible to everyone! 🎉
