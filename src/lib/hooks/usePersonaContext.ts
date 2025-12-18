'use client';

import { useState } from 'react';

export function usePersonaContext() {
  const [selectedPersona, setSelectedPersona] = useState<'field-msl' | 'manager' | 'vp'>('field-msl');

  return {
    selectedPersona,
    setSelectedPersona,
  };
}
