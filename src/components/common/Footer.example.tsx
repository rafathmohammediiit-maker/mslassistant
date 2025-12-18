/**
 * Footer Component with Strapi Integration (Example)
 * This is an example implementation showing how to fetch footer content from Strapi
 * 
 * To use this:
 * 1. Ensure your Strapi backend has a Footer single type configured
 * 2. Set NEXT_PUBLIC_STRAPI_URL in .env.local
 * 3. Replace the original Footer.tsx with this version (or adapt as needed)
 */

'use client';

import { Container } from '@/components/ui/Container';
import Link from 'next/link';
import { useFooter } from '@/lib/hooks/useStrapi';
import './Footer.css';

export function FooterWithStrapi() {
  const { footer, loading, error } = useFooter();

  // Fallback UI while loading
  if (loading) {
    return (
      <footer className="footer">
        <Container>
          <div className="footer-grid">
            <div className="footer-section animate-pulse">
              <div className="h-4 bg-gray-300 rounded w-24 mb-4"></div>
              <div className="space-y-2">
                <div className="h-3 bg-gray-200 rounded"></div>
                <div className="h-3 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </Container>
      </footer>
    );
  }

  // Fallback UI on error - show static content
  if (error || !footer) {
    console.error('Footer error:', error?.message);
    return <FooterFallback />;
  }

  // Render content from Strapi
  return (
    <footer className="footer">
      <Container>
        <div className="footer-grid">
          {footer.sections?.map((section) => (
            <div key={section.id} className="footer-section">
              <h5>{section.title}</h5>
              <ul>
                {section.links?.map((link, idx) => (
                  <li key={`${section.id}-${idx}`}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>{footer.copyrightText}</p>
          
          {footer.socialLinks && footer.socialLinks.length > 0 && (
            <div className="footer-social">
              {footer.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.platform}
                  className={`social-link social-${social.platform}`}
                >
                  {social.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </Container>
    </footer>
  );
}

/**
 * Fallback Footer Component
 * Used when Strapi is unavailable
 */
function FooterFallback() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer-grid">
          <div className="footer-section">
            <h4>MSL Assistant</h4>
            <p>Your AI-based, compliant-first assistant for medical affairs.</p>
          </div>

          <div className="footer-section">
            <h5>Solutions</h5>
            <ul>
              <li><Link href="/solutions/field-msl">For Field MSLs</Link></li>
              <li><Link href="/solutions/manager">For Managers</Link></li>
              <li><Link href="/solutions/vp">For VPs</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5>Company</h5>
            <ul>
              <li><Link href="/about">Why Us</Link></li>
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/">Blog</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5>Legal</h5>
            <ul>
              <li><Link href="/">Privacy</Link></li>
              <li><Link href="/">Terms</Link></li>
              <li><Link href="/">Compliance</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 MSL Assistant. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

export default FooterWithStrapi;
