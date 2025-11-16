# Firebase Preview Channels Deployment Guide

## 🎯 Overview
This project uses Firebase Preview Channels for modern, industry-standard deployment workflow with automatic renewals.

## 🌍 Environment URLs

### Production
- **URL**: https://cse-portfolio-summary.web.app (will be app.thebullstock.com)
- **Branch**: `main`
- **Deployment**: Automatic on push to main

### Development  
- **URL**: https://cse-portfolio-summary--dev-3td853qo.web.app (will be dev.thebullstock.com)
- **Branch**: `dev`  
- **Deployment**: Automatic on push to dev
- **Auto-renewal**: Every 25 days via GitHub Actions

### Pull Request Previews
- **URL**: Auto-generated for each PR
- **Expiration**: 7 days
- **Purpose**: Review changes before merging

## 🚀 Deployment Commands

### Manual Deployments
```bash
# Deploy to development preview channel
npm run deploy:dev

# Deploy to production
npm run deploy:prod

# Create PR preview channel
npm run deploy:pr
```

### Automatic Deployments
- **Push to `dev` branch** → Deploys to dev preview channel
- **Push to `main` branch** → Deploys to production
- **Create PR** → Creates temporary preview URL

## 🔄 Development Workflow

### 1. Feature Development
```bash
git checkout dev
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature
```

### 2. Create Pull Request
- GitHub automatically creates preview URL
- Review changes at the preview URL
- Merge PR to `dev` branch

### 3. Test on Development
- Push to `dev` branch automatically deploys to dev channel
- Test at: https://cse-portfolio-summary--dev-3td853qo.web.app
- No impact on production

### 4. Release to Production
```bash
git checkout main
git merge dev
git push origin main
# Automatically deploys to production
```

## ⚙️ GitHub Actions Setup

### Required Secrets
Add this secret in GitHub Repository Settings → Secrets and Variables → Actions:

**Secret Name**: `FIREBASE_SERVICE_ACCOUNT_CSE_PORTFOLIO_SUMMARY`
**Value**: Contents of Firebase service account JSON file

### How to Get Service Account Key:
1. Go to [Firebase Console](https://console.firebase.google.com/project/cse-portfolio-summary/settings/serviceaccounts/adminsdk)
2. Click "Generate new private key"
3. Copy the entire JSON content to the GitHub secret

## 🔧 Custom Domain Setup

### Production Domain (app.thebullstock.com)
1. Go to Firebase Console → Hosting
2. Click "Add custom domain" 
3. Enter `app.thebullstock.com`
4. Follow DNS verification steps

### Development Domain (dev.thebullstock.com)  
1. Go to Firebase Console → Hosting
2. Find the dev preview channel
3. Click "Add custom domain"
4. Enter `dev.thebullstock.com`
5. Follow DNS verification steps

## 📊 Channel Management

### View All Channels
```bash
firebase hosting:channel:list
```

### Delete Expired Channels
```bash
firebase hosting:channel:delete CHANNEL_NAME
```

### Manual Channel Renewal
```bash
firebase hosting:channel:deploy dev --expires 30d
```

## 🛠️ Environment Variables

The project uses environment-specific variables:

### Development (.env.development)
```env
VITE_ENVIRONMENT=development
VITE_FIREBASE_API_KEY=your-api-key
# ... other Firebase config
```

### Production (.env.production)  
```env
VITE_ENVIRONMENT=production
VITE_FIREBASE_API_KEY=your-api-key
# ... other Firebase config
```

## 🎯 Benefits of This Setup

✅ **No Production Impact**: Dev changes never touch production
✅ **Automatic Renewals**: Channels auto-renew every 25 days  
✅ **PR Previews**: Every PR gets a preview URL
✅ **Industry Standard**: Used by Google, Netflix, Airbnb
✅ **Zero Maintenance**: Fully automated workflow
✅ **Clean URLs**: Custom domains for both environments

## 🆘 Troubleshooting

### Channel Expired
If dev channel expires, run:
```bash
npm run deploy:dev
```

### GitHub Actions Failing
1. Check Firebase service account key is correct
2. Verify project permissions
3. Check workflow logs in GitHub Actions tab

### Custom Domain Issues
1. Verify DNS records point to Firebase
2. Wait for DNS propagation (up to 24 hours)
3. Check Firebase Console for SSL certificate status

## 📚 Additional Resources

- [Firebase Preview Channels Documentation](https://firebase.google.com/docs/hosting/test-preview-deploy)
- [GitHub Actions for Firebase](https://github.com/FirebaseExtended/action-hosting-deploy)
- [Firebase Custom Domains](https://firebase.google.com/docs/hosting/custom-domain)

---

This setup provides a modern, scalable deployment workflow that scales from startup to enterprise! 🚀