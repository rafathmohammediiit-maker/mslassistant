export const PERSONAS = {
  FIELD_MSL: {
    id: 'field-msl' as const,
    label: 'I am a Field MSL',
    focus: 'Efficiency, Prep time',
    painPoint: 'Stop spending 2 hours preparing for a 30-minute meeting.',
  },
  MANAGER: {
    id: 'manager' as const,
    label: 'I am a Manager',
    focus: 'Team Coaching, KPIs',
    painPoint: 'Improve team performance and measure impact.',
  },
  VP: {
    id: 'vp' as const,
    label: 'I am a VP',
    focus: 'Strategy, ROI',
    painPoint: 'Data rich, insight poor.',
  },
};

export const NAVIGATION = [
  { label: 'Platform', href: '#' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Why Us', href: '/about' },
  { label: 'Resources', href: '/resources' },
];

export const TRUST_PILLARS = [
  { icon: 'AIIcon', text: 'AI Powered' },
  { icon: 'ShieldIcon', text: 'Compliant First' },
  { icon: 'TargetIcon', text: 'MSL Focused' },
];
