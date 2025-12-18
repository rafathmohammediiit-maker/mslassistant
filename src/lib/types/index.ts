export interface Persona {
  id: 'field-msl' | 'manager' | 'vp';
  label: string;
  focus: string;
  painPoint: string;
}

export interface NavItem {
  label: string;
  href: string;
  submenu?: NavItem[];
}

export interface ContentResource {
  id: string;
  title: string;
  category: 'Strategy' | 'Career' | 'Tech';
  description: string;
  url: string;
}
