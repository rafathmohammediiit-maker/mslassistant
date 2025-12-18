'use client';

import Link from 'next/link';
import { NAVIGATION } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useHeader } from '@/lib/hooks/useStrapi';
import './Navigation.css';

export function Navigation() {
  const { header, loading, error } = useHeader();

  // Use Strapi data if available, fall back to constants
  const navItems = header?.navigationItems || NAVIGATION;

  return (
    <nav className="navbar">
      <Container className="nav-container">
        <Link href="/" className="logo">
          <span className="logo-text">{header?.title || 'MSL Assistant'}</span>
        </Link>

        <div className="nav-links">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>

        <Button variant="primary" size="sm">
          {header?.ctaButton?.label || 'Request a Demo'}
        </Button>
      </Container>
    </nav>
  );
}

export default Navigation;
