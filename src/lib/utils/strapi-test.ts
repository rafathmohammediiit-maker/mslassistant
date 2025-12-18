/**
 * Strapi API Testing Utility
 * Run this in the browser console to test Strapi connections
 */

// Test configuration
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

/**
 * Test basic Strapi connectivity
 */
async function testStrapiConnection() {
  console.log(`🔌 Testing Strapi connection to ${STRAPI_URL}...`);

  try {
    const response = await fetch(`${STRAPI_URL}/api/header`);
    if (response.ok) {
      console.log('✅ Strapi is running and accessible');
      const data = await response.json();
      console.log('📦 Header data:', data);
      return true;
    } else {
      console.error('❌ Strapi returned:', response.status, response.statusText);
      return false;
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Cannot reach Strapi:', errorMessage);
    return false;
  }
}

/**
 * Test all API endpoints
 */
async function testAllEndpoints() {
  const endpoints = [
    'header',
    'footer',
    'solutions',
    'pages',
    'articles',
    'resources',
  ];

  console.log('\n🧪 Testing all API endpoints...\n');

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`${STRAPI_URL}/api/${endpoint}`);
      if (response.ok) {
        const data = await response.json();
        const count = data.data?.length || 1;
        console.log(`✅ /${endpoint} - ${count} item(s)`);
      } else {
        console.log(`⚠️ /${endpoint} - ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.log(`❌ /${endpoint} - ${errorMessage}`);
    }
  }
}

/**
 * Test Footer data specifically
 */
async function testFooterData() {
  console.log('\n📄 Testing Footer Data...\n');

  try {
    const response = await fetch(`${STRAPI_URL}/api/footer`);
    if (response.ok) {
      const data = await response.json();
      const footer = data.data;

      console.log('✅ Footer loaded');
      console.log('  Copyright:', footer.copyrightText);
      console.log('  Sections:', footer.sections?.length || 0);
      console.log('  Social Links:', footer.socialLinks?.length || 0);

      if (footer.sections && footer.sections.length > 0) {
        console.log('\n  Section 1:');
        console.log('  - Title:', footer.sections[0].title);
        console.log('  - Links:', footer.sections[0].links?.length || 0);
      }

      return footer;
    } else {
      console.error('❌ Failed to load footer:', response.statusText);
      return null;
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Error fetching footer:', errorMessage);
    return null;
  }
}

/**
 * Test Solutions data
 */
async function testSolutionsData() {
  console.log('\n🎯 Testing Solutions Data...\n');

  try {
    const response = await fetch(`${STRAPI_URL}/api/solutions?populate=*`);
    if (response.ok) {
      const data = await response.json();
      const solutions = data.data;

      console.log(`✅ Solutions loaded: ${solutions.length} total`);

      solutions.forEach((solution: any, idx: number) => {
        console.log(`\n  Solution ${idx + 1}: ${solution.title}`);
        console.log(`  - Slug: ${solution.slug}`);
        console.log(`  - Persona: ${solution.persona}`);
        console.log(`  - Features: ${solution.features?.length || 0}`);
      });

      return solutions;
    } else {
      console.error('❌ Failed to load solutions:', response.statusText);
      return [];
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Error fetching solutions:', errorMessage);
    return [];
  }
}

/**
 * Test Header/Navigation data
 */
async function testHeaderData() {
  console.log('\n🧭 Testing Header/Navigation Data...\n');

  try {
    const response = await fetch(`${STRAPI_URL}/api/header`);
    if (response.ok) {
      const data = await response.json();
      const header = data.data;

      console.log('✅ Header loaded');
      console.log('  Title:', header.title);
      console.log('  Tagline:', header.tagline);
      console.log('  Nav Items:', header.navigationItems?.length || 0);
      console.log('  CTA Button:', header.ctaButton?.label);

      if (header.navigationItems && header.navigationItems.length > 0) {
        console.log('\n  Navigation Items:');
        header.navigationItems.forEach((item: any) => {
          console.log(`  - ${item.label} → ${item.href}`);
        });
      }

      return header;
    } else {
      console.error('❌ Failed to load header:', response.statusText);
      return null;
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Error fetching header:', errorMessage);
    return null;
  }
}

/**
 * Run all tests
 */
async function runAllTests() {
  console.clear();
  console.log('%c🧪 STRAPI API TEST SUITE', 'font-size: 16px; font-weight: bold; color: #0066cc;');
  console.log(`Testing endpoint: ${STRAPI_URL}\n`);

  const connected = await testStrapiConnection();

  if (!connected) {
    console.error('\n❌ Cannot proceed without Strapi connection');
    console.error('Make sure Strapi is running: npm run develop (in strapi-msl folder)');
    return;
  }

  await testAllEndpoints();
  await testHeaderData();
  await testFooterData();
  await testSolutionsData();

  console.log('\n%c✅ Testing Complete!', 'font-size: 14px; font-weight: bold; color: #00aa00;');
}

// Export for use in components
export {
  testStrapiConnection,
  testAllEndpoints,
  testFooterData,
  testSolutionsData,
  testHeaderData,
  runAllTests,
};

// Auto-run tests when imported
if (typeof window !== 'undefined') {
  console.log('%cRun runAllTests() to test your Strapi setup', 'color: #0066cc; font-weight: bold;');
}
