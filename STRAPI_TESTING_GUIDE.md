# Strapi Integration Testing Guide

## Quick Start Testing

### 1. Verify Strapi is Running

Open your browser and visit:
```
http://localhost:1337/admin
```

You should see the Strapi Admin Dashboard.

### 2. Test API Endpoints Directly

In your browser address bar, test these endpoints:

```
# Test Header
http://localhost:1337/api/header

# Test Footer
http://localhost:1337/api/footer

# Test Solutions
http://localhost:1337/api/solutions

# Test with population (relationships)
http://localhost:1337/api/solutions?populate=*
```

You should see JSON responses with your content.

### 3. Use Built-in Testing Utility

In your Next.js app, you can use the testing utilities:

#### In Browser Console

1. Open your Next.js app in browser: `http://localhost:3000`
2. Open Developer Tools (F12) → Console
3. Run tests:

```javascript
// Import and run the test suite
import { runAllTests } from '@/lib/utils/strapi-test';
runAllTests();
```

Or test individual endpoints:

```javascript
import { 
  testStrapiConnection,
  testFooterData,
  testSolutionsData,
  testHeaderData
} from '@/lib/utils/strapi-test';

// Test connection
await testStrapiConnection();

// Test specific data
const footer = await testFooterData();
const solutions = await testSolutionsData();
const header = await testHeaderData();
```

### 4. Test in React Components

Add this to any component temporarily to verify hooks work:

```tsx
'use client';

import { useFooter, useSolutions } from '@/lib/hooks/useStrapi';

export function DebugComponent() {
  const { footer, loading: footerLoading, error: footerError } = useFooter();
  const { solutions, loading: solutionsLoading } = useSolutions();

  return (
    <div style={{ padding: '20px', background: '#f0f0f0' }}>
      <h3>DEBUG: Strapi Data</h3>
      
      <p>Footer: {footerLoading ? '⏳ Loading...' : '✅ Loaded'}</p>
      {footerError && <p>❌ Error: {footerError.message}</p>}
      {footer && (
        <pre>{JSON.stringify(footer, null, 2).slice(0, 200)}</pre>
      )}

      <p>Solutions: {solutionsLoading ? '⏳ Loading...' : '✅ Loaded'}</p>
      {solutions && <p>Found {solutions.length} solutions</p>}
    </div>
  );
}
```

## Step-by-Step Integration Testing

### Phase 1: Verify Backend Setup

- [ ] Strapi running on `http://localhost:1337`
- [ ] Can access Admin Dashboard
- [ ] Content types created (Header, Footer, Solutions, etc.)
- [ ] Sample content created and published
- [ ] API endpoints return JSON when accessed directly

**Test Command:**
```bash
curl http://localhost:1337/api/footer
# Should return JSON data
```

### Phase 2: Verify Frontend Configuration

- [ ] `.env.local` file exists
- [ ] `NEXT_PUBLIC_STRAPI_URL=http://localhost:1337` is set
- [ ] Next.js app restarts after env file change
- [ ] No TypeScript errors in `src/lib/types/strapi.ts`

**Test:**
```bash
echo $env:NEXT_PUBLIC_STRAPI_URL  # Check env var
npm run build                       # Check for TypeScript errors
```

### Phase 3: Test API Service

**File:** `src/lib/services/strapi.service.ts`

Verify the service can make requests:

```typescript
import { strapiService } from '@/lib/services/strapi.service';

// Test in a server component or API route
const footer = await strapiService.getFooter();
console.log(footer);
```

### Phase 4: Test React Hooks

**File:** `src/lib/hooks/useStrapi.ts`

Test in a client component:

```tsx
'use client';

import { useFooter } from '@/lib/hooks/useStrapi';

export function TestFooter() {
  const { footer, loading, error } = useFooter();

  if (loading) return <p>Loading footer...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return (
    <div>
      <p>Copyright: {footer?.copyrightText}</p>
      <p>Sections: {footer?.sections?.length || 0}</p>
    </div>
  );
}
```

### Phase 5: Test Component Integration

Test each updated component:

#### Footer Component
1. Go to any page with the Footer
2. Check browser Console for errors
3. Verify footer content loads from Strapi
4. If error, should show fallback footer

#### Navigation Component
1. Check header displays from Strapi
2. Verify nav items appear correctly
3. CTA button text should load from Strapi

#### Solutions Page
1. Visit `/solutions`
2. Should display solutions from Strapi
3. If empty, should show default solutions
4. Links should work to individual solution pages

## Troubleshooting Checklist

### Issue: "Cannot reach Strapi"

**Symptoms:**
- Console shows "NetworkError" or "Failed to fetch"
- Footer shows fallback content

**Solutions:**
1. Verify Strapi is running:
   ```bash
   curl http://localhost:1337/api/header
   # Should return JSON, not Connection refused
   ```

2. Check port 1337 is available
3. Check firewall isn't blocking localhost:1337
4. Restart Strapi: `npm run develop`

### Issue: "CORS Error"

**Symptoms:**
- Browser console: "CORS policy: No 'Access-Control-Allow-Origin'"
- Data doesn't load

**Solutions:**
1. In Strapi Admin → Settings → CORS
2. Add your frontend URL:
   ```json
   {
     "origin": ["http://localhost:3000"],
     "credentials": true
   }
   ```
3. Restart Strapi

### Issue: "Data shows as empty"

**Symptoms:**
- API returns empty arrays
- Solutions page shows default content

**Solutions:**
1. Check content is **Published** (not Draft):
   - Go to Strapi Admin
   - Click Content Manager
   - For each item, ensure "Publish" button is clicked
   
2. Verify API permissions:
   - Settings → Users & Permissions → Roles
   - Edit "Public" role
   - Check "Find" and "FindOne" are enabled for content types

3. Test endpoint directly:
   ```
   http://localhost:1337/api/solutions
   # Should show array with items
   ```

### Issue: "TypeScript Errors"

**Symptoms:**
- Build fails with type errors
- IDE shows red squiggles

**Solutions:**
1. Rebuild TypeScript:
   ```bash
   npm run build
   ```

2. Check types are imported correctly:
   ```tsx
   import { StrapiFooter } from '@/lib/types/strapi';
   ```

3. Verify hook exports:
   ```tsx
   import { useFooter } from '@/lib/hooks/useStrapi';
   ```

### Issue: "Hooks return undefined/null data"

**Symptoms:**
- Component loads, but data is null
- Console shows no errors

**Solutions:**
1. Check Strapi response in Network tab:
   - Open DevTools → Network
   - Look for `/api/` requests
   - Check Response tab

2. Verify data structure matches types:
   ```javascript
   // In console, test API
   const res = await fetch('http://localhost:1337/api/footer');
   const data = await res.json();
   console.log(data); // Compare structure with StrapiFooter type
   ```

3. Add debug logging:
   ```tsx
   const { footer, error, loading } = useFooter();
   console.log('Footer:', { footer, error, loading });
   ```

## Performance Testing

### Test API Response Times

```javascript
async function testApiPerformance() {
  const endpoints = ['header', 'footer', 'solutions'];
  
  for (const endpoint of endpoints) {
    const start = performance.now();
    await fetch(`http://localhost:1337/api/${endpoint}`);
    const time = performance.now() - start;
    console.log(`${endpoint}: ${time.toFixed(2)}ms`);
  }
}

testApiPerformance();
```

**Expected:** < 500ms per request

### Test Component Load Time

Use React DevTools Profiler:
1. Open DevTools → Profiler
2. Navigate to page with Strapi-integrated components
3. Check render time
4. Should be < 100ms excluding network

## Success Criteria

All of these should be true:

- ✅ Strapi Admin Dashboard loads on `localhost:1337/admin`
- ✅ All API endpoints return data: `/api/header`, `/api/footer`, etc.
- ✅ Footer component displays Strapi content (not fallback)
- ✅ Navigation displays from Strapi
- ✅ Solutions page loads solutions
- ✅ No console errors
- ✅ No CORS warnings
- ✅ Component render time < 200ms
- ✅ API responses in Network tab show 200 status

## Next Steps

Once all tests pass:

1. **Add more content** to Strapi (articles, resources, etc.)
2. **Update remaining components** (Resources, Blog pages)
3. **Implement caching** for better performance
4. **Deploy Strapi** to production server
5. **Configure environment variables** for production

---

**Need Help?**
- Check [STRAPI_INTEGRATION.md](STRAPI_INTEGRATION.md) for setup
- Check [STRAPI_MANUAL_SETUP.md](STRAPI_MANUAL_SETUP.md) for Strapi setup
- Review [STRAPI_SETUP_CHECKLIST.md](STRAPI_SETUP_CHECKLIST.md) for progress tracking
