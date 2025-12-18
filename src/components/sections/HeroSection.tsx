'use client';

import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import './HeroSection.css';

export function HeroSection() {
  // Default content
  const heroData = {
    title: 'Your AI-Based, Compliant-First Assistant for Medical Affairs',
    subtitle: 'Transform how you prepare, deliver, and measure the impact of medical intelligence',
    ctaText: 'Meet Your Assistant',
    secondaryCtaText: 'Learn More',
  };

  // TODO: Integrate useHeroSection hook when Strapi is ready
  // const { hero, loading } = useHeroSection('home');
  // const heroData = hero || defaultHero;

  return (
    <section className="hero">
      <div className="hero-background"></div>
      <Container className="hero-content">
        <div className="hero-text">
          <h1>{heroData.title}</h1>
          <p className="hero-subtitle">
            {heroData.subtitle}
          </p>
          <div className="hero-buttons">
            <Button variant="primary" size="lg">
              {heroData.ctaText}
            </Button>
            <Button variant="secondary" size="lg">
              {heroData.secondaryCtaText}
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="animated-box">
            <div className="query-display">
              <span className="query-label">What is the latest safety data on Drug X?</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
