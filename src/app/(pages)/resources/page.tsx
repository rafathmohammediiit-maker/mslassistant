import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import './page.css';

const resources = [
  {
    id: 1,
    title: 'ROI of Medical Affairs 2025',
    category: 'Strategy',
    description: 'Whitepaper on calculating return on investment for medical affairs initiatives.',
    isGated: true,
  },
  {
    id: 2,
    title: 'Compliance Best Practices Guide',
    category: 'Compliance',
    description: 'Essential guidelines for maintaining compliance in digital medical affairs.',
    isGated: true,
  },
  {
    id: 3,
    title: 'The Future of AI in Medical Affairs',
    category: 'Tech',
    description: 'Exploring emerging technologies and their impact on the field.',
    isGated: false,
  },
  {
    id: 4,
    title: 'Building High-Performance MSL Teams',
    category: 'Career',
    description: 'Strategies for recruiting, developing, and retaining top MSL talent.',
    isGated: true,
  },
  {
    id: 5,
    title: 'KOL Engagement in the Digital Age',
    category: 'Strategy',
    description: 'Modern approaches to meaningful KOL relationships and engagement.',
    isGated: false,
  },
  {
    id: 6,
    title: 'Data Analytics for Medical Affairs',
    category: 'Tech',
    description: 'Leveraging data to drive decision-making and demonstrate impact.',
    isGated: false,
  },
];

export default function ResourcesPage() {
  return (
    <main>
      <section className="resources-hero">
        <Container>
          <h1>Resources & Knowledge Center</h1>
          <p className="hero-subtitle">High-quality content for MSLs and Medical Affairs leaders</p>
        </Container>
      </section>

      <section className="resources-content">
        <Container>
          <div className="resources-grid">
            {resources.map((resource) => (
              <Card key={resource.id} className="resource-card">
                <div className="resource-tag">{resource.category}</div>
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
                {resource.isGated ? (
                  <Button variant="primary">Download</Button>
                ) : (
                  <Button variant="secondary">Read Article</Button>
                )}
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
