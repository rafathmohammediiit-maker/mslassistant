import { TRUST_PILLARS } from '@/lib/constants';
import { Container } from '@/components/ui/Container';
import './TrustTriumvirate.css';

export function TrustTriumvirate() {
  return (
    <section className="trust-triumvirate">
      <Container>
        <div className="trust-container">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.text} className="trust-item card">
              <div className="trust-icon">✨</div>
              <p className="trust-text">{pillar.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default TrustTriumvirate;
