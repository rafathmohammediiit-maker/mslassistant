import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import '../field-msl/page.css';

export default function VPPage() {
  return (
    <main>
      <section className="solution-hero">
        <Container>
          <h1>Solutions for VPs of Medical Affairs</h1>
          <p className="hero-subtitle">Data rich, insight poor? Let's change that.</p>
        </Container>
      </section>

      <section className="solution-content">
        <Container>
          <div className="solution-grid">
            <Card>
              <h3>Strategic Insight Aggregation</h3>
              <p>Transform data into actionable strategy. Synthesize information from across your organization and market to inform decisions.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>ROI Measurement & Analytics</h3>
              <p>Quantify the impact of your medical affairs function. Track KPIs and demonstrate value to executive leadership.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>Competitive Intelligence</h3>
              <p>Monitor competitor medical affairs strategies and outcomes. Stay ahead with market-level insights and benchmarking.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>Regulatory & Compliance Hub</h3>
              <p>Ensure enterprise-wide compliance. Manage risk through centralized policies, auditing, and compliance verification.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>
          </div>

          <div className="cta-section">
            <h2>Drive Medical Affairs Strategy with Intelligence</h2>
            <p>VPs report 40% improvement in decision velocity and 25% increase in strategic impact measurement.</p>
            <Button variant="primary">Request a Demo</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
