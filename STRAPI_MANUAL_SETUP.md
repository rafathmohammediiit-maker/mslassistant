# Strapi Backend Setup - Quick Start Guide

## Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

## Step 1: Create Strapi Project

Run this command in your Documents folder (or preferred location):

```bash
npm create strapi-app@latest strapi-msl -- --quickstart
```

This will:
- Create a new Strapi project called `strapi-msl`
- Use SQLite as the database (no setup required)
- Automatically start the server

Wait for the installation to complete. It will open http://localhost:1337/admin in your browser.

## Step 2: Create Admin Account

On the registration page:
1. Enter your **Email**: e.g., admin@mslassistant.com
2. Enter a **Password**: Create a strong password
3. Click **Let's Start**

You'll see the Strapi Admin Dashboard.

## Step 3: Create Content Types

### 3.1 Header (Single Type)

1. Click **Content-Type Builder** (left sidebar)
2. Click **Create new collection type**
3. Enter name: `header`
4. Keep as **Single Type** (toggle if needed)
5. Click **Continue**

**Add these fields:**
- `title` (Text, required)
- `tagline` (Text)
- `ctaButton` (Component - create new)
  - In component: 
    - `label` (Text)
    - `href` (Text)
- `navigationItems` (Component - Repeatable)
  - `label` (Text)
  - `href` (Text)
  - `icon` (Text, optional)

6. Click **Save**
7. Go back to Content Manager
8. Create an entry for Header with your content
9. Click **Publish**

### 3.2 Footer (Single Type)

1. Content-Type Builder → Create Single Type
2. Name: `footer`

**Add these fields:**
- `copyrightText` (Text, required)
- `sections` (Component - Repeatable)
  - `title` (Text)
  - `links` (JSON - for flexibility)
- `socialLinks` (Component - Repeatable)
  - `platform` (Text: twitter, linkedin, etc.)
  - `url` (Text)

Create sample content:
```json
{
  "copyrightText": "© 2025 MSL Assistant. All rights reserved.",
  "sections": [
    {
      "title": "Solutions",
      "links": [
        { "label": "For Field MSLs", "href": "/solutions/field-msl" },
        { "label": "For Managers", "href": "/solutions/manager" },
        { "label": "For VPs", "href": "/solutions/vp" }
      ]
    },
    {
      "title": "Company",
      "links": [
        { "label": "Why Us", "href": "/about" },
        { "label": "Resources", "href": "/resources" },
        { "label": "Blog", "href": "/blog" }
      ]
    },
    {
      "title": "Legal",
      "links": [
        { "label": "Privacy", "href": "/privacy" },
        { "label": "Terms", "href": "/terms" },
        { "label": "Compliance", "href": "/compliance" }
      ]
    }
  ],
  "socialLinks": [
    { "platform": "linkedin", "url": "https://linkedin.com" },
    { "platform": "twitter", "url": "https://twitter.com" }
  ]
}
```

9. Click **Publish**

### 3.3 Solutions (Collection Type)

1. Content-Type Builder → Create Collection Type
2. Name: `solution` (singular)

**Add these fields:**
- `title` (Text, required)
- `slug` (UID, required - point to title)
- `subtitle` (Text)
- `description` (Rich Text)
- `image` (Media - Single media)
- `features` (Component - Repeatable)
  - `title` (Text)
  - `description` (Text)
  - `icon` (Text)
- `persona` (Enumeration)
  - Values: `field-msl`, `manager`, `vp`
- `publishedAt` (Date)

**Add sample solutions:**

```
1. For Field MSLs
   - slug: field-msl
   - persona: field-msl
   - description: Your AI-powered assistant for on-the-fly KOL engagement...
   - features: [Instant AI Q&A, KOL Activity Tracking, etc.]

2. For Managers
   - slug: manager
   - persona: manager
   - description: Real-time visibility into team activities...
   - features: [Team Dashboard, Performance Analytics, etc.]

3. For VPs
   - slug: vp
   - persona: vp
   - description: Strategic insights and compliance oversight...
   - features: [Executive Dashboard, Compliance Monitoring, etc.]
```

Publish each one.

### 3.4 Pages (Collection Type)

1. Name: `page` (singular)

**Add these fields:**
- `title` (Text, required)
- `slug` (UID, required)
- `description` (Text)
- `content` (Rich Text)
- `sections` (Component - Repeatable)
  - `title` (Text)
  - `content` (Rich Text)
  - `order` (Number)
- `meta` (Component)
  - `title` (Text)
  - `description` (Text)
  - `keywords` (JSON)

**Add sample pages:**
- About page (slug: about)
- Resources page (slug: resources)
- Blog page (slug: blog)

### 3.5 Articles (Collection Type)

1. Name: `article` (singular)

**Add these fields:**
- `title` (Text, required)
- `slug` (UID, required)
- `description` (Text)
- `content` (Rich Text)
- `author` (Relation to Authors - create Authors type if needed)
- `category` (Relation to Categories - create Categories type)
- `featuredImage` (Media)
- `tags` (JSON)
- `publishedAt` (Date)

### 3.6 Resources (Collection Type)

1. Name: `resource` (singular)

**Add these fields:**
- `title` (Text, required)
- `slug` (UID, required)
- `description` (Text)
- `resourceType` (Enumeration: guide, whitepaper, case-study, template, webinar)
- `content` (Rich Text)
- `file` (Media - for downloads)
- `category` (Text)
- `publishedAt` (Date)

## Step 4: Configure API Permissions

1. Go to **Settings** (gear icon in left sidebar)
2. Click **Users & Permissions** → **Roles**
3. Click on **Public** role
4. Under **Permissions**, find **Content-Types**
5. For each content type (header, footer, solutions, pages, articles, resources):
   - Check ✓ **Find** (GET all)
   - Check ✓ **FindOne** (GET single)
6. Click **Save**

## Step 5: Test API Endpoints

Open your browser and test these URLs:

```
http://localhost:1337/api/header
http://localhost:1337/api/footer
http://localhost:1337/api/solutions
http://localhost:1337/api/pages
http://localhost:1337/api/articles
http://localhost:1337/api/resources
```

You should see JSON responses with your content.

## Step 6: Keep Strapi Running

While developing, keep Strapi running in a terminal:

```bash
cd strapi-msl
npm run develop
```

The server will run on http://localhost:1337

## Troubleshooting

### Strapi Won't Start
- Check if port 1337 is available
- Delete `.strapi` folder and `node_modules`, then reinstall
- Check Node.js version: `node --version` (should be 16+)

### Content Not Appearing
- Make sure content is **Published** (not Draft)
- Check API permissions in Settings
- Refresh API in browser

### CORS Issues
If you get CORS errors:
1. Go to Settings → CORS
2. Add your frontend URL: `http://localhost:3000`
3. Save and restart Strapi

## Next Steps

Once Strapi is running with content types and sample data:
1. Your frontend .env.local is already configured
2. Update components to use the Strapi hooks (see component update instructions)
3. Test integration in your Next.js app

---

**Quick Links:**
- Strapi Docs: https://docs.strapi.io
- API Docs: https://docs.strapi.io/dev-docs/api/rest
