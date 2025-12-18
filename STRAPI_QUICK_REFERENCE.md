# Strapi Integration - Quick Reference Card

## 🎯 Quick Start (5 Minutes)

### 1. Install Strapi
```bash
npm create strapi-app@latest strapi-msl -- --quickstart
# Wait for installation and admin dashboard to open
```

### 2. Create Content Types (in Strapi Admin)
- Header, Footer (Single Types)
- Solutions, Pages, Articles, Resources (Collections)

See [STRAPI_MANUAL_SETUP.md](STRAPI_MANUAL_SETUP.md) for details

### 3. Add & Publish Content
Click **Publish** button for each item (not just Save)

### 4. Configure API Permissions
Settings → Users & Permissions → Roles → Public
Enable: Find, FindOne for all content types

### 5. Test
```javascript
// In browser console at http://localhost:3000
import { runAllTests } from '@/lib/utils/strapi-test';
await runAllTests();
```

---

## 🔗 API Endpoints

```
GET  http://localhost:1337/api/header
GET  http://localhost:1337/api/footer
GET  http://localhost:1337/api/solutions
GET  http://localhost:1337/api/solutions?filters[slug]=$eq:field-msl
GET  http://localhost:1337/api/pages
GET  http://localhost:1337/api/articles
GET  http://localhost:1337/api/resources
```

---

## 📚 React Hook Usage

```tsx
'use client';

import { 
  useFooter, 
  useSolutions, 
  useHeader,
  useArticles 
} from '@/lib/hooks/useStrapi';

export function MyComponent() {
  const { footer, loading, error } = useFooter();
  const { solutions } = useSolutions();
  const { header } = useHeader();
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return <div>{footer?.copyrightText}</div>;
}
```

---

## 🗂️ File Locations

| What | Where |
|------|-------|
| API Client | `src/lib/services/strapi.service.ts` |
| Types | `src/lib/types/strapi.ts` |
| Hooks | `src/lib/hooks/useStrapi.ts` |
| Image Utils | `src/lib/utils/strapi-image.ts` |
| Tests | `src/lib/utils/strapi-test.ts` |
| Config | `.env.local` |

---

## 🎨 Component Updates

| Component | File | Status |
|-----------|------|--------|
| Footer | `src/components/common/Footer.tsx` | ✅ Done |
| Navigation | `src/components/common/Navigation.tsx` | ✅ Done |
| Solutions Page | `src/app/(pages)/solutions/page.tsx` | ✅ Done |
| About Page | `src/app/(pages)/about/page.tsx` | ✅ Prepared |
| Hero Section | `src/components/sections/HeroSection.tsx` | ✅ Prepared |

---

## 🔧 Environment Setup

**`.env.local`** (Already created)
```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

---

## ⚡ Common Tasks

### Fetch all solutions
```tsx
const { solutions } = useSolutions();
```

### Fetch solutions by persona
```tsx
const { solutions } = useSolutionsByPersona('field-msl');
```

### Fetch single page
```tsx
const { page } = usePageBySlug('about');
```

### Fetch with pagination
```tsx
const { solutions } = useSolutions({
  pageSize: 10,
  page: 1,
  sort: ['title:asc']
});
```

---

## 🧪 Testing Commands

```javascript
// Test connection
import { testStrapiConnection } from '@/lib/utils/strapi-test';
await testStrapiConnection();

// Test all endpoints
import { testAllEndpoints } from '@/lib/utils/strapi-test';
await testAllEndpoints();

// Test specific data
import { testFooterData, testSolutionsData } from '@/lib/utils/strapi-test';
await testFooterData();
await testSolutionsData();
```

---

## 🚨 Troubleshooting Quick Fixes

**Strapi won't start**
```bash
# Delete cache and reinstall
rm -rf node_modules
npm install
npm run develop
```

**CORS Error**
→ Strapi Settings → CORS → Add `http://localhost:3000`

**Data not showing**
→ Make sure content is **Published** in Strapi, not Draft

**"Cannot reach Strapi"**
→ Check Strapi running: `curl http://localhost:1337/api/header`

---

## 🚀 Deployment Checklist

- [ ] Strapi deployed to production server
- [ ] `.env.local` updated with production URL
- [ ] Next.js built and deployed
- [ ] Test API endpoints work
- [ ] Monitor errors in production

---

## 📞 Help Resources

| Issue | See |
|-------|-----|
| Setup | [STRAPI_MANUAL_SETUP.md](STRAPI_MANUAL_SETUP.md) |
| Integration | [STRAPI_INTEGRATION.md](STRAPI_INTEGRATION.md) |
| Testing | [STRAPI_TESTING_GUIDE.md](STRAPI_TESTING_GUIDE.md) |
| Examples | [Footer.example.tsx](src/components/common/Footer.example.tsx) |

---

## 🎯 Success Indicators

✅ All these should be true:
- Strapi running on http://localhost:1337
- Admin dashboard accessible
- Content published in Strapi
- Footer shows Strapi content
- No console errors
- `runAllTests()` passes

---

## 💾 Development Workflow

**Terminal 1:**
```bash
cd strapi-msl
npm run develop
```

**Terminal 2:**
```bash
cd mslassistant
npm run dev
```

**Access:**
- Frontend: http://localhost:3000
- Strapi Admin: http://localhost:1337/admin
- API: http://localhost:1337/api

---

**Status**: ✅ Ready for Strapi Backend Setup
**Updated**: December 15, 2025
