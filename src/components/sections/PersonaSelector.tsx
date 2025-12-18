'use client';

import { useState } from 'react';
import { PERSONAS } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';
import './PersonaSelector.css';

export function PersonaSelector() {
  const [selectedPersona, setSelectedPersona] = useState<keyof typeof PERSONAS>('FIELD_MSL');

  const personaList = Object.entries(PERSONAS);
  const current = PERSONAS[selectedPersona];

  return (
    <section className="persona-selector">
      <Container>
        <div className="persona-header">
          <h2>Tailored Solutions by Persona</h2>
          <p>Select your role to see features designed specifically for you</p>
        </div>
        
        <div className="persona-tabs">
          {personaList.map(([key, persona]) => (
            <button
              key={key}
              className={`persona-tab ${selectedPersona === key ? 'active' : ''}`}
              onClick={() => setSelectedPersona(key as keyof typeof PERSONAS)}
            >
              {persona.label}
            </button>
          ))}
        </div>

        <Card className="persona-content">
          <h3>{current.label}</h3>
          <p className="pain-point">{current.painPoint}</p>
          <p className="focus">Focus: <strong>{current.focus}</strong></p>
          <Link href={`/solutions/${current.id}`}>
            <Button variant="primary">
              Explore Solutions
            </Button>
          </Link>
        </Card>
      </Container>
    </section>
  );
}

export default PersonaSelector;
