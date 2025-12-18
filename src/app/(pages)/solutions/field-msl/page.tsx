import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import './page.css';

export default function FieldMSLPage() {
  return (
    <main>
      <section className="solution-hero">
        <Container>
          <h1>Solutions for Field MSLs</h1>
          <p className="hero-subtitle">Stop spending 2 hours preparing for a 30-minute meeting</p>
        </Container>
      </section>

      <section className="solution-content">
        <Container>
          <div className="solution-grid">
            <Card>
              <h3>AI Publication Intelligence</h3>
              <p>Know about new publications before your KOLs do. Get automatically curated scientific papers relevant to your portfolio.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>Smart Meeting Prep</h3>
              <p>Generate comprehensive talking points and key insights in minutes, not hours. Stay ahead with synthesized medical intelligence.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>Compliance-First Knowledge</h3>
              <p>Every response is auditable and compliant. Built for the regulatory landscape medical affairs professionals navigate daily.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>KOL Universe Mapping</h3>
              <p>Visualize and understand your KOL network. Identify gaps and opportunities in your medical affairs strategy.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>
          </div>

          <div className="cta-section">
            <h2>Ready to Transform Your Workflow?</h2>
            <p>Join field MSLs who are spending less time preparing and more time delivering value.</p>
            <Button variant="primary">Request a Demo</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
