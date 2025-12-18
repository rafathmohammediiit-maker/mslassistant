#!/usr/bin/env node

/**
 * Strapi Setup Script
 * Automates Strapi installation and content type creation
 * 
 * Run this after Strapi is installed:
 * node setup-strapi.js
 */

const fs = require('fs');
const path = require('path');
const axios = require('axios');

const STRAPI_URL = 'http://localhost:1337';
const API_ENDPOINT = `${STRAPI_URL}/api`;

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
};

const log = {
  info: (msg) => console.log(`${colors.blue}ℹ${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
};

/**
 * Check if Strapi is running
 */
async function checkStrapiConnection() {
  log.info('Checking Strapi connection...');
  try {
    const response = await axios.get(`${STRAPI_URL}/admin`);
    log.success('Strapi is running!');
    return true;
  } catch (error) {
    log.error(`Cannot connect to Strapi at ${STRAPI_URL}`);
    log.info(`Start Strapi with: cd strapi-msl && npm run develop`);
    return false;
  }
}

/**
 * Create sample header content
 */
async function createHeader() {
  log.info('Creating Header content...');
  try {
    const data = {
      data: {
        title: 'MSL Assistant',
        tagline: 'Your AI-based, compliant-first assistant for medical affairs',
        navigationItems: [
          { label: 'Solutions', href: '/solutions' },
          { label: 'About', href: '/about' },
          { label: 'Resources', href: '/resources' },
        ],
        ctaButton: {
          label: 'Request a Demo',
          href: '/demo',
        },
      },
    };

    const response = await axios.post(`${API_ENDPOINT}/headers`, data);
    log.success('Header created');
    return response.data;
  } catch (error) {
    log.warn(`Header creation skipped (may not exist yet): ${error.message}`);
  }
}

/**
 * Create sample footer content
 */
async function createFooter() {
  log.info('Creating Footer content...');
  try {
    const data = {
      data: {
        copyrightText: '© 2025 MSL Assistant. All rights reserved.',
        sections: [
          {
            title: 'Solutions',
            links: [
              { label: 'For Field MSLs', href: '/solutions/field-msl' },
              { label: 'For Managers', href: '/solutions/manager' },
              { label: 'For VPs', href: '/solutions/vp' },
            ],
          },
          {
            title: 'Company',
            links: [
              { label: 'Why Us', href: '/about' },
              { label: 'Resources', href: '/resources' },
              { label: 'Blog', href: '/blog' },
            ],
          },
          {
            title: 'Legal',
            links: [
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/terms' },
              { label: 'Compliance', href: '/compliance' },
            ],
          },
        ],
        socialLinks: [
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'twitter', url: 'https://twitter.com' },
        ],
      },
    };

    const response = await axios.post(`${API_ENDPOINT}/footers`, data);
    log.success('Footer created');
    return response.data;
  } catch (error) {
    log.warn(`Footer creation skipped (may not exist yet): ${error.message}`);
  }
}

/**
 * Create sample solutions
 */
async function createSolutions() {
  log.info('Creating Solutions...');

  const solutions = [
    {
      title: 'For Field MSLs',
      slug: 'field-msl',
      subtitle: 'Stop spending 2 hours preparing for a 30-minute meeting',
      description:
        'Transform your KOL engagement with AI-powered preparation, real-time intelligence access, and compliance-assured interactions.',
      persona: 'field-msl',
      features: [
        { title: 'AI Publication Intelligence', description: 'Instant answers to complex medical questions' },
        { title: 'Smart Meeting Prep', description: 'Automated preparation for every KOL engagement' },
        { title: 'Compliance-First Knowledge', description: 'Every response auditable and compliant' },
      ],
    },
    {
      title: 'For Managers',
      slug: 'manager',
      subtitle: 'Focus: Team Coaching and KPIs',
      description:
        'Empower your team with real-time visibility, performance insights, and AI-driven coaching tools.',
      persona: 'manager',
      features: [
        { title: 'Team Performance Dashboard', description: 'Real-time insights into team activities' },
        { title: 'AI-Powered Coaching', description: 'Personalized recommendations for each team member' },
        { title: 'Compliance Oversight', description: 'Automated monitoring of team interactions' },
      ],
    },
    {
      title: 'For VPs of Medical Affairs',
      slug: 'vp',
      subtitle: 'Data rich, insight poor? Let\'s change that.',
      description:
        'Transform strategic decision-making with aggregated intelligence, ROI measurement, and competitive analysis.',
      persona: 'vp',
      features: [
        { title: 'Strategic Insight Aggregation', description: 'Consolidated view of market intelligence' },
        { title: 'ROI Measurement', description: 'Quantifiable impact of Medical Affairs activities' },
        { title: 'Competitive Intelligence', description: 'Real-world evidence and market positioning' },
      ],
    },
  ];

  for (const solution of solutions) {
    try {
      const response = await axios.post(`${API_ENDPOINT}/solutions`, { data: solution });
      log.success(`Solution created: ${solution.title}`);
    } catch (error) {
      log.warn(`Solution "${solution.title}" skipped: ${error.message}`);
    }
  }
}

/**
 * Create sample pages
 */
async function createPages() {
  log.info('Creating Pages...');

  const pages = [
    {
      title: 'About',
      slug: 'about',
      description: 'Learn about MSL Assistant',
      content: 'MSL Assistant is an AI-based, compliant-first platform designed for medical affairs professionals.',
      meta: {
        title: 'About MSL Assistant',
        description: 'Learn about our platform',
        keywords: ['about', 'msl', 'assistant'],
      },
    },
    {
      title: 'Resources',
      slug: 'resources',
      description: 'Resources and guides',
      content: 'Access our collection of guides, case studies, and best practices.',
      meta: {
        title: 'Resources',
        description: 'MSL Assistant resources and guides',
        keywords: ['resources', 'guides', 'msl'],
      },
    },
  ];

  for (const page of pages) {
    try {
      const response = await axios.post(`${API_ENDPOINT}/pages`, { data: page });
      log.success(`Page created: ${page.title}`);
    } catch (error) {
      log.warn(`Page "${page.title}" skipped: ${error.message}`);
    }
  }
}

/**
 * Configure API permissions
 */
async function configurePermissions() {
  log.info('Configuring API permissions...');
  log.warn('Note: API permissions should be configured in Strapi Admin Dashboard');
  log.info('Path: Settings → Users & Permissions → Roles → Public');
  log.info('Enable "Find" and "FindOne" for all content types');
}

/**
 * Main setup function
 */
async function runSetup() {
  console.log(`
${colors.blue}╔═══════════════════════════════════════╗${colors.reset}
${colors.blue}║     Strapi Setup - MSL Assistant       ║${colors.reset}
${colors.blue}╚═══════════════════════════════════════╝${colors.reset}
  `);

  // Check connection
  const connected = await checkStrapiConnection();
  if (!connected) {
    process.exit(1);
  }

  console.log('');

  // Create content
  await createHeader();
  await createFooter();
  await createSolutions();
  await createPages();
  await configurePermissions();

  console.log(`
${colors.green}✓ Setup complete!${colors.reset}

Next steps:
1. Go to ${STRAPI_URL}/admin
2. Publish your content (Draft → Publish)
3. Configure API permissions:
   - Settings → Users & Permissions → Roles → Public
   - Enable "Find" and "FindOne" for all content types
4. Test your API:
   - curl ${API_ENDPOINT}/footer
   - curl ${API_ENDPOINT}/solutions

Your frontend is ready to connect at: http://localhost:3000
  `);
}

// Run setup
runSetup().catch((error) => {
  log.error(`Setup failed: ${error.message}`);
  process.exit(1);
});
