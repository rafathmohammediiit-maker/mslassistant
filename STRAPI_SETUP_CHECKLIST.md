# Strapi Integration Setup Checklist

## ✅ Frontend Setup (Completed)

- [x] API Service layer created (`src/lib/services/strapi.service.ts`)
- [x] TypeScript types defined (`src/lib/types/strapi.ts`)
- [x] React hooks for data fetching (`src/lib/hooks/useStrapi.ts`)
- [x] Image utilities (`src/lib/utils/strapi-image.ts`)
- [x] Environment configuration template (`.env.example`)
- [x] Integration guide (`STRAPI_INTEGRATION.md`)
- [x] Example component implementation (`src/components/common/Footer.example.tsx`)

## ⚙️ Backend Setup (TODO)

### 1. Strapi Installation
- [ ] Install Strapi: `npm create strapi-app@latest my-project`
- [ ] Navigate to project: `cd my-project`
- [ ] Start dev server: `npm run develop`
- [ ] Access admin: http://localhost:1337/admin

### 2. Content Type Creation
- [ ] Create **Header** (Single Type)
- [ ] Create **Footer** (Single Type)
- [ ] Create **Solutions** (Collection Type)
- [ ] Create **Pages** (Collection Type)
- [ ] Create **Articles** (Collection Type)
- [ ] Create **Testimonials** (Collection Type)
- [ ] Create **Resources** (Collection Type)
- [ ] Create **Categories** (Collection Type for Articles)
- [ ] Create **Authors** (Collection Type for Articles)

### 3. API Permissions
- [ ] Go to Settings → Users & Permissions → Roles
- [ ] Edit **Public** role
- [ ] Grant **Find** (GET list) permission for all content types
- [ ] Grant **FindOne** (GET single) permission for all content types
- [ ] Save changes

### 4. Content Population
- [ ] Create Header content in Strapi
- [ ] Create Footer content in Strapi
- [ ] Create at least 3 Solutions
- [ ] Create Home/About pages
- [ ] Create sample Articles with Categories
- [ ] Create sample Resources
- [ ] **Publish all content** (mark as Published, not Draft)

## 🔧 Frontend Configuration (TODO)

### 1. Environment Variables
- [ ] Create `.env.local` file in project root
- [ ] Add `NEXT_PUBLIC_STRAPI_URL=http://localhost:1337`
- [ ] Add `STRAPI_API_TOKEN=` (if using protected content)

### 2. Component Updates
- [ ] Update **Footer** component to use `useFooter()` hook
- [ ] Update **Header/Navigation** to use `useHeader()` hook
- [ ] Update **Solutions pages** to fetch from Strapi
- [ ] Update **Pages** to fetch dynamic content
- [ ] Update **Blog** to fetch articles from Strapi

### 3. Testing
- [ ] Test Footer loads from Strapi
- [ ] Test Header/Navigation loads
- [ ] Test Solutions page displays correct content
- [ ] Check browser console for errors
- [ ] Verify data in Network tab

## 📋 Key Files Reference

| File | Purpose |
|------|---------|
| `src/lib/services/strapi.service.ts` | API client for all Strapi endpoints |
| `src/lib/types/strapi.ts` | TypeScript type definitions |
| `src/lib/hooks/useStrapi.ts` | React hooks for data fetching |
| `src/lib/utils/strapi-image.ts` | Image URL and file utilities |
| `STRAPI_INTEGRATION.md` | Detailed integration guide |
| `.env.example` | Environment variables template |

## 🚀 Deployment Considerations

### Development
```bash
# Strapi backend
cd strapi-project
npm run develop

# Frontend
cd frontend
npm run dev
```

### Production
- [ ] Deploy Strapi to production server/cloud (e.g., Heroku, Railway, Vercel)
- [ ] Update `NEXT_PUBLIC_STRAPI_URL` to production Strapi URL
- [ ] Set up API token for production if needed
- [ ] Configure CORS in Strapi for production domain
- [ ] Enable CDN/caching for images

## 🔐 Security Checklist

- [ ] Restrict API access in Strapi (public vs authenticated)
- [ ] Don't commit `.env.local` (add to `.gitignore`)
- [ ] Use environment variables for sensitive data
- [ ] Configure CORS properly for production domains
- [ ] Validate user input before sending to Strapi
- [ ] Use HTTPS in production

## 🐛 Troubleshooting

### Port Conflicts
Strapi defaults to port 1337, change if needed:
```bash
npm run develop -- --port 1338
```
Update `NEXT_PUBLIC_STRAPI_URL` accordingly.

### CORS Issues
In Strapi admin, go to Settings → CORS and add your frontend URL:
```json
{
  "origin": ["http://localhost:3000", "https://yourdomain.com"],
  "credentials": true
}
```

### Content Not Showing
1. Ensure content is **Published** (not Draft)
2. Check API permissions in Strapi
3. Verify `NEXT_PUBLIC_STRAPI_URL` is correct
4. Check browser Network tab for API responses

### Type Errors
Run TypeScript compiler to catch type issues:
```bash
npm run build
```

## 📚 Useful Commands

```bash
# Generate/update types from Strapi
npm run strapi:types

# Check Strapi status
curl http://localhost:1337/health

# Clear Next.js cache
rm -rf .next

# Test Strapi API
curl http://localhost:1337/api/footer
```

## 📞 Support Resources

- [Strapi Documentation](https://docs.strapi.io)
- [Next.js Documentation](https://nextjs.org/docs)
- [Strapi REST API Guide](https://docs.strapi.io/dev-docs/api/rest)
- [Strapi Discord Community](https://discord.strapi.io)

## Next Steps

1. Set up Strapi backend (see Backend Setup section above)
2. Configure environment variables
3. Start integrating components one by one
4. Test each integration before moving to next component
5. Deploy to production when ready

---

**Last Updated:** December 15, 2025
