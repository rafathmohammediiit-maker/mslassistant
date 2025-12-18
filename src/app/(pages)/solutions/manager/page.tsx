import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import '../field-msl/page.css';

export default function ManagerPage() {
  return (
    <main>
      <section className="solution-hero">
        <Container>
          <h1>Solutions for Managers</h1>
          <p className="hero-subtitle">Focus: Team Coaching and KPIs</p>
        </Container>
      </section>

      <section className="solution-content">
        <Container>
          <div className="solution-grid">
            <Card>
              <h3>Team Performance Dashboard</h3>
              <p>Monitor team efficiency, prep time, and KOL engagement metrics in real-time. Make data-driven decisions to improve performance.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>AI-Powered Coaching</h3>
              <p>Provide coaching recommendations tailored to individual MSL performance and learning needs. Build team excellence systematically.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>Team Compliance Oversight</h3>
              <p>Ensure all team activities remain compliant. Audit trails and compliance verification built into every interaction.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3>Knowledge Sharing Hub</h3>
              <p>Aggregate and share best practices across your team. Create a learning culture with institutional knowledge systems.</p>
              <Button variant="secondary">Learn More</Button>
            </Card>
          </div>

          <div className="cta-section">
            <h2>Build a High-Performance Medical Affairs Team</h2>
            <p>Managers are achieving 30% improvement in team efficiency metrics with MSL Assistant.</p>
            <Button variant="primary">Request a Demo</Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
