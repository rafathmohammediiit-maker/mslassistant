# ⚡ STRAPI QUICK INSTALLATION & SETUP

## 🚀 Super Fast Setup (30 minutes)

### Step 1: Install Strapi (Automated)

**Option A: Windows Users**
```bash
# Double-click this file:
install-strapi.bat

# Or run in PowerShell:
& ".\install-strapi.bat"
```

**Option B: All Users (Manual)**
```bash
cd Documents
npm create strapi-app@latest strapi-msl -- --quickstart
```

Wait for installation. When done, Strapi admin will open at http://localhost:1337/admin

### Step 2: Create Your Admin Account

In the browser window that opens:
1. Enter your **Email** (e.g., admin@mslassistant.com)
2. Enter a **Password**
3. Click **Let's Start**

You should see the Strapi Admin Dashboard.

---

## 📋 Content Type Setup (Manual - 15 minutes)

In Strapi Admin, follow these steps exactly:

### Create Header (Single Type)

1. Click **Content-Type Builder** (left sidebar)
2. Click **Create new single type**
3. Name: `header` → Click **Continue**
4. **Add Fields** (click "Add another field" between each):

```
Field 1: title
  Type: Text
  Required: Yes

Field 2: tagline  
  Type: Text

Field 3: navigationItems
  Type: Component (create new)
  Name: navigation-item
  Repeatable: Yes
  
  Inside navigation-item add:
  - label (Text)
  - href (Text)
  - icon (Text, optional)

Field 4: ctaButton
  Type: Component
  Name: cta-button
  
  Inside cta-button add:
  - label (Text)
  - href (Text)
```

5. Click **Save**
6. Go to **Content Manager**
7. Click **header** under Drafts
8. Create entry with this data:

```json
{
  "title": "MSL Assistant",
  "tagline": "Your AI-based, compliant-first assistant for medical affairs",
  "navigationItems": [
    { "label": "Solutions", "href": "/solutions" },
    { "label": "About", "href": "/about" },
    { "label": "Resources", "href": "/resources" }
  ],
  "ctaButton": {
    "label": "Request a Demo",
    "href": "/demo"
  }
}
```

9. **IMPORTANT**: Click **Publish** (top right)

### Create Footer (Single Type)

1. Content-Type Builder → Create Single Type
2. Name: `footer`
3. **Add Fields**:

```
Field 1: copyrightText
  Type: Text
  Required: Yes

Field 2: sections
  Type: Component
  Name: footer-section
  Repeatable: Yes
  
  Inside footer-section add:
  - title (Text)
  - links (JSON)

Field 3: socialLinks
  Type: Component
  Name: social-link
  Repeatable: Yes
  
  Inside social-link add:
  - platform (Text: twitter, linkedin, facebook, etc.)
  - url (Text)
```

4. Save and create entry:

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
        { "label": "Resources", "href": "/resources" }
      ]
    },
    {
      "title": "Legal",
      "links": [
        { "label": "Privacy", "href": "/privacy" },
        { "label": "Terms", "href": "/terms" }
      ]
    }
  ],
  "socialLinks": [
    { "platform": "linkedin", "url": "https://linkedin.com" },
    { "platform": "twitter", "url": "https://twitter.com" }
  ]
}
```

5. **IMPORTANT**: Click **Publish**

### Create Solutions (Collection Type)

1. Content-Type Builder → Create Collection Type
2. Name: `solution` (singular)
3. **Add Fields**:

```
Field 1: title
  Type: Text
  Required: Yes

Field 2: slug
  Type: UID
  Required: Yes
  Attached field: title

Field 3: subtitle
  Type: Text

Field 4: description
  Type: Rich Text

Field 5: persona
  Type: Enumeration
  Values: field-msl, manager, vp

Field 6: features
  Type: Component
  Name: feature
  Repeatable: Yes
  
  Inside feature add:
  - title (Text)
  - description (Text)
  - icon (Text, optional)
```

4. Save
5. Create 3 entries:

**Entry 1:**
```json
{
  "title": "For Field MSLs",
  "slug": "field-msl",
  "subtitle": "Stop spending 2 hours preparing for a 30-minute meeting",
  "description": "Transform your KOL engagement with AI-powered preparation...",
  "persona": "field-msl",
  "features": [
    { "title": "AI Publication Intelligence", "description": "Instant answers to complex questions" },
    { "title": "Smart Meeting Prep", "description": "Automated preparation for KOL meetings" },
    { "title": "Compliance-First", "description": "Auditable and compliant interactions" }
  ]
}
```

**Entry 2:**
```json
{
  "title": "For Managers",
  "slug": "manager",
  "subtitle": "Focus: Team Coaching and KPIs",
  "description": "Empower your team with real-time visibility...",
  "persona": "manager",
  "features": [
    { "title": "Team Dashboard", "description": "Real-time team insights" },
    { "title": "AI Coaching", "description": "Personalized recommendations" },
    { "title": "Compliance Oversight", "description": "Automated monitoring" }
  ]
}
```

**Entry 3:**
```json
{
  "title": "For VPs of Medical Affairs",
  "slug": "vp",
  "subtitle": "Data rich, insight poor? Let's change that.",
  "description": "Transform strategic decision-making...",
  "persona": "vp",
  "features": [
    { "title": "Strategic Aggregation", "description": "Consolidated intelligence view" },
    { "title": "ROI Measurement", "description": "Quantifiable impact" },
    { "title": "Competitive Intelligence", "description": "Market positioning" }
  ]
}
```

6. **PUBLISH ALL THREE** entries

---

## 🔐 Configure API Permissions (5 minutes)

1. Click **Settings** (gear icon, bottom left)
2. Click **Users & Permissions** → **Roles**
3. Click **Public** role
4. Under **Permissions**, scroll to **Content-Type Permissions**
5. For EACH content type (header, footer, solutions):
   - Click to expand
   - Check ✓ **find** (allows GET /api/header)
   - Check ✓ **findOne** (allows GET /api/header/:id)
6. **SAVE** (top right)

---

## ✅ Verification Checklist

After setup, verify everything:

```bash
# Test endpoint 1: Header
curl http://localhost:1337/api/header

# Test endpoint 2: Footer  
curl http://localhost:1337/api/footer

# Test endpoint 3: Solutions
curl http://localhost:1337/api/solutions

# All should return JSON with your content
```

Or open these in browser:
- http://localhost:1337/api/header
- http://localhost:1337/api/footer
- http://localhost:1337/api/solutions

---

## 🚀 Run Both Servers

### Terminal 1: Strapi Backend
```bash
cd Documents/strapi-msl
npm run develop
```

### Terminal 2: Next.js Frontend
```bash
cd Documents/mslassistant
npm run dev
```

Visit: **http://localhost:3000**

Footer and Navigation should display Strapi content!

---

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find package" | Run `npm install` in strapi-msl folder |
| Content not showing | Make sure it's **Published** (not Draft) |
| API returns empty | Check API permissions are enabled |
| Components show fallback | Check Strapi is running on port 1337 |
| CORS error | Settings → CORS → Add http://localhost:3000 |

---

## ⏱️ Total Time

- Install Strapi: 10 min
- Create content types: 15 min
- Add content & publish: 5 min
- Configure permissions: 5 min
- **Total: 35 minutes**

---

**You're done!** Your MSL Assistant is now connected to Strapi. 🎉
