'use client';

import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import { useSolutions } from '@/lib/hooks/useStrapi';
import './page.css';

// Fallback solutions if Strapi is unavailable
const defaultSolutions = [
  {
    id: 'field-msl',
    title: 'For Field MSLs',
    slug: 'field-msl',
    description: 'Stop spending 2 hours preparing for a 30-minute meeting',
    features: [
      { title: 'AI Publication Intelligence' },
      { title: 'Smart Meeting Prep' },
      { title: 'Compliance-First Knowledge' },
    ],
  },
  {
    id: 'manager',
    title: 'For Managers',
    slug: 'manager',
    description: 'Focus: Team Coaching and KPIs',
    features: [
      { title: 'Team Performance Dashboard' },
      { title: 'AI-Powered Coaching' },
      { title: 'Compliance Oversight' },
    ],
  },
  {
    id: 'vp',
    title: 'For VPs of Medical Affairs',
    slug: 'vp',
    description: 'Data rich, insight poor? Let\'s change that.',
    features: [
      { title: 'Strategic Insight Aggregation' },
      { title: 'ROI Measurement' },
      { title: 'Competitive Intelligence' },
    ],
  },
];

// Helper to safely extract text from rich text or plain text
const safeText = (value: any): string => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value.toString) return value.toString();
  return String(value);
};

export default function SolutionsPage() {
  const { solutions, loading, error } = useSolutions({ pageSize: 10 });

  // Use Strapi solutions if available, otherwise use defaults
  const displaySolutions = (solutions && Array.isArray(solutions) && solutions.length > 0) 
    ? solutions 
    : defaultSolutions;

  if (error) {
    console.error('Failed to load solutions:', error?.message);
  }

  return (
    <main>
      <section className="solutions-hero">
        <Container>
          <h1>Solutions by Persona</h1>
          <p className="hero-subtitle">Tailored features designed for your role in medical affairs</p>
        </Container>
      </section>

      <section className="solutions-content">
        <Container>
          <div className="solutions-grid">
            {displaySolutions && Array.isArray(displaySolutions) && displaySolutions.map((solution) => {
              const solutionKey = String(solution?.id || solution?.slug || Math.random());
              return (
                <Link
                  key={solutionKey}
                  href={`/solutions/${solution.slug}`}
                  className="solution-link"
                >
                  <Card className="solution-card">
                    <div className="solution-icon">🏥</div>
                    <h3>{safeText(solution.title)}</h3>
                    <p className="solution-description">{safeText(solution.description)}</p>

                    <div className="solution-features">
                      {solution.features && Array.isArray(solution.features) && solution.features.map((feature, idx) => {
                        let featureKey: string;
                        let featureTitle: string;
                        
                        if (typeof feature === 'string') {
                          featureKey = String(feature).trim() || `feature-${idx}`;
                          featureTitle = feature;
                        } else if (feature && typeof feature === 'object' && 'title' in feature) {
                          const title = (feature as any).title;
                          featureKey = String((feature as any).id || title || `feature-${idx}`).trim();
                          featureTitle = safeText(title);
                        } else {
                          featureKey = `feature-${idx}`;
                          featureTitle = 'Feature';
                        }
                        
                        return (
                          <div key={featureKey} className="feature-item">
                            <span className="feature-bullet">✓</span>
                            <span>{featureTitle}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="solution-cta">
                      Explore →
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
