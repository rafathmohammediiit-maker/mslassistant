# Strapi Integration Guide

## Overview

This guide explains how to integrate your MSL Assistant frontend with Strapi backend for content management.

## Setup Instructions

### 1. Environment Configuration

Create a `.env.local` file in your project root:

```env
# Strapi Configuration
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your-api-token-here (optional)
```

**Note:** `NEXT_PUBLIC_*` prefix makes variables accessible in the browser.

### 2. Strapi Backend Setup

#### Required Content Types

Create the following content types in your Strapi Admin Panel:

**1. Header (Single Type)**
- title (Text)
- tagline (Text)
- ctaButton (Component)
  - label (Text)
  - href (Text)
- navigationItems (Component)
  - label (Text)
  - href (Text)
  - children (Repeatable Component)

**2. Footer (Single Type)**
- copyrightText (Text)
- sections (Component - Repeatable)
  - title (Text)
  - links (JSON or Dynamic Zone)
- socialLinks (Component - Repeatable)
  - platform (Enumeration: twitter, linkedin, facebook, etc.)
  - url (Text)

**3. Solutions (Collection)**
- title (Text) - Required
- slug (UID) - Required
- subtitle (Text)
- description (Rich Text)
- image (Media)
- features (Component - Repeatable)
  - title (Text)
  - description (Text)
  - icon (Text)
- persona (Enumeration) - field-msl, manager, vp
- publishedAt (Date)

**4. Pages (Collection)**
- title (Text) - Required
- slug (UID) - Required
- description (Text)
- content (Rich Text)
- sections (Component - Repeatable)
  - title (Text)
  - content (Rich Text)
  - order (Number)
- meta (Component)
  - title (Text)
  - description (Text)
  - keywords (JSON)

**5. Articles (Collection)**
- title (Text) - Required
- slug (UID) - Required
- description (Text)
- content (Rich Text)
- author (Relation to Author)
- category (Relation to Category)
- featuredImage (Media)
- tags (Text)
- publishedAt (Date)

**6. Resources (Collection)**
- title (Text) - Required
- slug (UID) - Required
- description (Text)
- resourceType (Enumeration) - guide, whitepaper, case-study, template, webinar
- content (Rich Text)
- file (Media)
- downloadUrl (Text)
- category (Text)
- publishedAt (Date)

**7. Testimonials (Collection)**
- quote (Text) - Required
- author (Text) - Required
- role (Text)
- company (Text)
- image (Media)
- rating (Number - 1-5)
- publishedAt (Date)

### 3. API Permissions

In Strapi Admin Panel, set API permissions:

1. Go to **Settings > Users & Permissions > Roles**
2. Edit **Public** role
3. Under **Content-Type Permissions**, grant access:
   - Find (GET all items)
   - FindOne (GET single item)
4. Apply to all content types

## Usage Examples

### Using Hooks in Components (Client-Side)

```tsx
'use client';
import { useFooter } from '@/lib/hooks/useStrapi';

export function Footer() {
  const { footer, loading, error } = useFooter();

  if (loading) return <div>Loading footer...</div>;
  if (error) return <div>Error loading footer</div>;

  return (
    <footer>
      <div className="footer-grid">
        {footer?.sections.map((section) => (
          <div key={section.id} className="footer-section">
            <h5>{section.title}</h5>
            <ul>
              {section.links.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p>{footer?.copyrightText}</p>
    </footer>
  );
}
```

### Using Service in Server-Side Code

```tsx
import { strapiService } from '@/lib/services/strapi.service';

export async function generateMetadata() {
  const response = await strapiService.getPageBySlug('about');
  const page = response.data;

  return {
    title: page.meta.title,
    description: page.meta.description,
  };
}
```

### Fetching Solutions by Persona

```tsx
'use client';
import { useSolutionsByPersona } from '@/lib/hooks/useStrapi';

export function PersonaSolutions({ personaType }: { personaType: string }) {
  const { solutions, loading } = useSolutionsByPersona(personaType);

  return (
    <div className="solutions-grid">
      {solutions.map((solution) => (
        <div key={solution.id} className="solution-card">
          <h3>{solution.title}</h3>
          <p>{solution.description}</p>
          {solution.features.map((feature) => (
            <div key={feature.id}>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
```

## Advanced Configuration

### Custom Query Parameters

```tsx
const { solutions } = useSolutions({
  pageSize: 10,
  page: 1,
  sort: ['title:asc'],
  populate: ['image', 'features'],
  filters: { persona: 'field-msl' },
});
```

### Error Handling

```tsx
const { articles, error, loading } = useArticles(undefined, {
  onError: (error) => {
    console.error('Failed to load articles:', error.message);
  },
});
```

### Caching Strategy

The hooks implement automatic cleanup and state management. For Next.js server-side caching:

```tsx
export const revalidate = 3600; // Revalidate every hour

export async function getStaticProps() {
  const response = await strapiService.getSolutions();
  return {
    props: { solutions: response.data },
    revalidate: 3600,
  };
}
```

## Troubleshooting

### Connection Issues

1. **Verify Strapi is running:** `http://localhost:1337/admin`
2. **Check `NEXT_PUBLIC_STRAPI_URL`** is correct
3. **Check API permissions** in Strapi Admin Panel
4. **Browser console** for CORS errors

### Data Not Loading

1. **Publish content** in Strapi (Draft vs Published)
2. **Verify content types** match expected structure
3. **Check API response** in browser Network tab
4. **Use browser DevTools** to inspect data structure

### Type Errors

1. **Ensure population fields match** Strapi relations
2. **Update type definitions** if schema changes
3. **Run TypeScript compiler:** `npm run build`

## Best Practices

1. **Always populate relations:** Include related data in queries
2. **Use pagination** for large datasets
3. **Implement error boundaries** in React components
4. **Cache at appropriate levels:** Server-side when possible
5. **Validate data** before rendering
6. **Use TypeScript** for type safety

## Additional Resources

- [Strapi Documentation](https://docs.strapi.io)
- [Strapi API Documentation](https://docs.strapi.io/developer-docs/latest/api/rest-api.html)
- [Next.js Data Fetching](https://nextjs.org/docs/basic-features/data-fetching)
