# ⚡ QUICK START CARD

## 🚀 3-STEP SETUP (30 minutes total)

---

## STEP 1: INSTALL STRAPI (10 min)

### 🪟 Windows
```
1. Go to: Documents/mslassistant
2. Double-click: install-strapi.bat
3. Done!
```

### 🍎 Mac / 🐧 Linux
```bash
bash ~/Documents/mslassistant/install-strapi.sh
```

---

## STEP 2: SETUP CONTENT (20 min)

### A. Create Content Types
**In Strapi Admin:**
1. Content-Type Builder
2. Create "Header" (Single Type)
3. Create "Footer" (Single Type)
4. Create "Solutions" (Collection)
5. See QUICK_START.md for exact fields

### B. Add Sample Data
- 1 Header
- 1 Footer
- 3 Solutions

### C. Publish Everything
⚠️ **IMPORTANT**: Click "PUBLISH" not just "Save"

### D. Configure Permissions
Settings → Users & Permissions → Roles → Public
- ✅ Find
- ✅ FindOne

---

## STEP 3: RUN SERVERS (5 min)

### Terminal 1: Strapi
```bash
cd Documents/strapi-msl
npm run develop
```

### Terminal 2: Next.js
```bash
cd Documents/mslassistant
npm run dev
```

### Visit:
http://localhost:3000

---

## ✨ DONE!

You'll see Strapi content on:
- ✅ Footer
- ✅ Navigation
- ✅ Solutions page

---

## 🧪 VERIFY

In browser console:
```javascript
import { runAllTests } from '@/lib/utils/strapi-test';
await runAllTests();
```

Should show: ✅ All tests passed

---

## 🆘 STUCK?

| Issue | File |
|-------|------|
| Installation | INSTALLATION_GUIDE.md |
| Content types | QUICK_START.md |
| Testing | STRAPI_TESTING_GUIDE.md |
| General | SETUP.md |

---

## 📋 CHECKLIST

- [ ] Strapi installed
- [ ] Content types created
- [ ] Sample data added
- [ ] Content published
- [ ] Permissions configured
- [ ] Both servers running
- [ ] Data shows on site
- [ ] Tests pass

---

## ⏱️ TIME BREAKDOWN

| Task | Time |
|------|------|
| Install | 10 min |
| Setup | 15 min |
| Run | 5 min |
| **TOTAL** | **30 min** |

---

## 🎯 NEXT ACTION

👉 **Run installation script for your OS** (above)

---

Created: December 15, 2025