# Deploy P2P Cafeteria to Vercel

## Quick Deployment Steps

Since `npx expo export -p web` is failing due to SSR issues, we'll use an alternative approach:

### Method: Deploy Development Server

1. **Login to Vercel**:
   ```bash
   vercel login
   ```

2. **Deploy**:
   ```bash
   vercel --prod
   ```

3. When prompted:
   - Set up and deploy? **Y**
   - Which scope? Pick your account
   - Link to existing project? **N**
   - Project name: **p2pcafeteria** (or press Enter)
   - Which directory? **./** (press Enter)
   - Override settings? **N**

Vercel will provide a production URL!

---

## Alternative: Use GitHub + Vercel Auto-Deploy

If the above doesn't work due to the export issue:

1. Push your code to GitHub
2. Go to vercel.com
3. Click "Import Project"
4. Select your GitHub repo
5. Vercel will handle the build

---

## For iPhone Users (After Deployment)

1. Open the Vercel URL in **Safari**
2. Tap the **Share** button
3. Select **"Add to Home Screen"**
4. Tap **Add**

The app will install as a standalone PWA!

---

## Current Limitation

The `expo export` command is failing because of React Native Web SSR compatibility issues. This is a known Expo limitation when using certain native modules on web.

**Workaround**: Since Vercel can run Node.js servers, you can deploy the development server instead of static files. However, this uses serverless functions which may have cold starts.

**Best Solution**: For production, either:
1. Remove the SSR incompatible packages (complex)
2. Use a platform that supports Expo natively (Netlify, Railway)
3. Deploy as a React Native app (not web) and use deep links
