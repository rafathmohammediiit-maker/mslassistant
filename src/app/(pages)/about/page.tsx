'use client';

import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { usePageBySlug } from '@/lib/hooks/useStrapi';
import './page.css';

export default function AboutPage() {
  // TODO: Implement when Strapi page content is ready
  // const { page, loading, error } = usePageBySlug('about');

  return (
    <main>
      <section className="about-hero">
        <Container>
          <h1>Why MSL Assistant?</h1>
          <p className="hero-subtitle">The philosophy behind a fundamentally different approach</p>
        </Container>
      </section>

      <section className="about-vision">
        <Container>
          <div className="vision-timeline">
            <div className="timeline-item">
              <div className="timeline-marker">Yesterday</div>
              <Card className="timeline-card">
                <h3>System of Record</h3>
                <p>CRM platforms focused on capturing data. Powerful for management but limited for actionable intelligence.</p>
              </Card>
            </div>

            <div className="timeline-arrow">→</div>

            <div className="timeline-item">
              <div className="timeline-marker">Today</div>
              <Card className="timeline-card">
                <h3>System of Intelligence</h3>
                <p>Data platforms provide insights, but require human synthesis and action. Often overwhelming and fragmented.</p>
              </Card>
            </div>

            <div className="timeline-arrow">→</div>

            <div className="timeline-item">
              <div className="timeline-marker">Tomorrow</div>
              <Card className="timeline-card">
                <h3>System of Action</h3>
                <p>MSL Assistant: A proactive partner that synthesizes intelligence and enables immediate action. Compliant, precise, and efficient.</p>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <section className="about-principles">
        <Container>
          <h2>Our Core Principles</h2>

          <div className="principles-grid">
            <Card>
              <h3>✓ Compliance First</h3>
              <p>Every interaction is auditable, traceable, and compliant with regulatory requirements. We don't compromise on governance.</p>
            </Card>

            <Card>
              <h3>⚡ Efficiency at Scale</h3>
              <p>Reduce prep time from hours to minutes. Enable your team to deliver more value with the same resources.</p>
            </Card>

            <Card>
              <h3>🧠 Intelligent Synthesis</h3>
              <p>Go beyond data retrieval. Our AI synthesizes information to provide actionable insights, not just information.</p>
            </Card>

            <Card>
              <h3>👥 MSL Focused</h3>
              <p>Built by people who understand the medical affairs landscape. Every feature solves real problems medical professionals face.</p>
            </Card>
          </div>
        </Container>
      </section>

      <section className="about-mission">
        <Container>
          <h2>Our Mission</h2>
          <p>To transform medical affairs from a data-heavy, time-consuming function into a proactive, intelligent force multiplier that drives clinical impact and business value.</p>
        </Container>
      </section>
    </main>
  );
}
