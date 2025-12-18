# 🔗 CONNECTING TO STRAPI CLOUD

**Problem**: Data in Strapi Cloud not showing in Next.js  
**Solution**: Update environment variables and API configuration

---

## ✅ STEP 1: Get Your Strapi Cloud URL

1. Go to your **Strapi Cloud Dashboard**
   - https://cloud.strapi.io

2. Find your project URL
   - It looks like: `https://your-project-name.strapi.cloud`
   - Copy the full URL

3. Example:
   ```
   https://my-msl-project.strapi.cloud
   ```

---

## ✅ STEP 2: Update .env.local

Open: `Documents/mslassistant/.env.local`

Replace:
```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

With your Strapi Cloud URL:
```env
NEXT_PUBLIC_STRAPI_URL=https://your-project-name.strapi.cloud
```

**Example**:
```env
NEXT_PUBLIC_STRAPI_URL=https://my-msl-project.strapi.cloud
```

---

## ✅ STEP 3: Verify API Permissions in Strapi Cloud

1. In Strapi Cloud admin panel, go to:
   - **Settings** → **Users & Permissions** → **Roles** → **Public**

2. Make sure these are ENABLED for all your content types:
   - ✅ **find** (list all items)
   - ✅ **findOne** (get single item)

3. If disabled, enable them and save

---

## ✅ STEP 4: Verify Content is Published

1. In Strapi Cloud admin:
   - Go to each content type (Header, Footer, Solutions, etc.)
   
2. Make sure status is **"PUBLISHED"** (not just saved)
   - If it says "DRAFT", click **Publish** button
   - Status should show **Published**

3. Check all content:
   - [ ] Header - Published
   - [ ] Footer - Published
   - [ ] Solutions - Published
   - [ ] Pages - Published
   - [ ] Articles - Published
   - [ ] Resources - Published

---

## ✅ STEP 5: Check API Token (If Needed)

If your content requires authentication:

1. In Strapi Cloud Settings:
   - **Settings** → **API Tokens** → **Create new API token**

2. Set scope: **Full access**

3. Copy the token

4. Add to `.env.local`:
   ```env
   STRAPI_API_TOKEN=your_token_here
   ```

---

## ✅ STEP 6: Restart Next.js Dev Server

```bash
# Stop current server (Ctrl+C)

# Restart
npm run dev
```

**Important**: Next.js needs to restart to load the new environment variables!

---

## ✅ STEP 7: Test the Connection

Open browser console at `http://localhost:3000` and run:

```javascript
import { runAllTests } from '@/lib/utils/strapi-test';
await runAllTests();
```

You should see:
```
✅ Strapi connection: OK
✅ Header data: Retrieved
✅ Footer data: Retrieved
✅ Solutions data: Retrieved
```

---

## 🔍 TROUBLESHOOTING

### Issue: Still not seeing data

**Check 1: URL is correct**
```bash
# Test with curl (replace with your URL)
curl https://your-project-name.strapi.cloud/api/header

# Should return JSON data, not 404
```

**Check 2: Content is published**
- Go to Strapi Cloud admin
- Check each item's status
- Must say "Published"

**Check 3: Permissions enabled**
- Strapi Cloud → Settings → Users & Permissions → Roles → Public
- ✅ find
- ✅ findOne
- Click Save

**Check 4: Dev server restarted**
```bash
# Make sure you stopped and restarted
npm run dev
```

**Check 5: Environment variable loaded**
```bash
# Check if variable is set
echo $env:NEXT_PUBLIC_STRAPI_URL  # PowerShell
echo $NEXT_PUBLIC_STRAPI_URL      # Bash
```

---

## 📋 CHECKLIST

- [ ] Strapi Cloud URL copied
- [ ] .env.local updated with correct URL
- [ ] API permissions enabled (Public role)
- [ ] All content published in Strapi Cloud
- [ ] Dev server restarted (npm run dev)
- [ ] Test ran successfully in console

---

## 📝 NEXT.JS RESTART IS CRITICAL

If you update `.env.local`, you MUST restart the dev server:

```bash
# 1. Stop server (Ctrl+C in terminal)
# 2. Start again
npm run dev
```

Without restart, Next.js won't load the new URL!

---

## 🎯 EXPECTED RESULTS

After following all steps:

✅ **Footer** - Shows Strapi data (or fallback)  
✅ **Navigation** - Shows Strapi menu (or fallback)  
✅ **Solutions** - Shows Strapi solutions (or fallback)  
✅ **Browser Console** - No errors about "Not Found"  
✅ **API Tests** - All pass with ✅  

---

## 🚀 QUICK SUMMARY

1. Copy your Strapi Cloud URL
2. Update `.env.local` with correct URL
3. Verify permissions in Strapi Cloud
4. Make sure all content is PUBLISHED
5. Restart `npm run dev`
6. Test with `runAllTests()`

That's it! Your data should now show. 🎉

---

## 📞 COMMON URLS

| Service | URL Format |
|---------|-----------|
| **Strapi Cloud** | `https://project-name.strapi.cloud` |
| **Strapi Local** | `http://localhost:1337` |
| **Strapi Self-Hosted** | `https://your-domain.com` |

---

**Status**: Ready to connect  
**Next**: Update .env.local and restart dev server