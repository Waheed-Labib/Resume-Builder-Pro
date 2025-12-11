import type { Template } from '@/types/resume';

export const templates: Template[] = [
  // Professional Templates
  {
    id: 'professional-1',
    name: 'Executive Classic',
    description: 'A timeless design perfect for corporate and executive roles',
    category: 'professional',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/professional-1.png',
    colors: ['#0d6e6e', '#1a2b3c', '#f8fafc'],
    tags: ['corporate', 'executive', 'traditional', 'clean'],
  },
  {
    id: 'professional-2',
    name: 'Corporate Edge',
    description: 'Modern professional with a sidebar for skills and contact',
    category: 'professional',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/professional-2.png',
    colors: ['#2563eb', '#1e293b', '#ffffff'],
    tags: ['business', 'sidebar', 'photo', 'structured'],
  },
  {
    id: 'professional-3',
    name: 'Legal Brief',
    description: 'Formal layout ideal for legal and academic positions',
    category: 'professional',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/professional-3.png',
    colors: ['#4a5568', '#1a202c', '#f7fafc'],
    tags: ['legal', 'academic', 'formal', 'serif'],
  },
  {
    id: 'professional-4',
    name: 'Finance Pro',
    description: 'Clean and organized for finance professionals',
    category: 'professional',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/professional-4.png',
    colors: ['#065f46', '#1f2937', '#ffffff'],
    tags: ['finance', 'banking', 'clean', 'minimal'],
  },

  // Modern Templates
  {
    id: 'modern-1',
    name: 'Tech Forward',
    description: 'Bold modern design for tech industry professionals',
    category: 'modern',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/modern-1.png',
    colors: ['#7c3aed', '#18181b', '#fafafa'],
    tags: ['tech', 'developer', 'modern', 'bold'],
  },
  {
    id: 'modern-2',
    name: 'Gradient Flow',
    description: 'Eye-catching gradient accents with modern typography',
    category: 'modern',
    layout: 'one-column',
    hasPhoto: true,
    thumbnail: '/templates/modern-2.png',
    colors: ['#ec4899', '#8b5cf6', '#fafafa'],
    tags: ['gradient', 'colorful', 'trendy', 'creative'],
  },
  {
    id: 'modern-3',
    name: 'Dark Mode',
    description: 'Sleek dark theme for a striking impression',
    category: 'modern',
    layout: 'sidebar',
    hasPhoto: true,
    thumbnail: '/templates/modern-3.png',
    colors: ['#22d3ee', '#0f172a', '#1e293b'],
    tags: ['dark', 'tech', 'modern', 'sidebar'],
  },
  {
    id: 'modern-4',
    name: 'Split Screen',
    description: 'Contemporary split design with visual hierarchy',
    category: 'modern',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/modern-4.png',
    colors: ['#f97316', '#27272a', '#fafafa'],
    tags: ['split', 'visual', 'modern', 'organized'],
  },
  {
    id: 'modern-5',
    name: 'Neon Accent',
    description: 'Clean design with vibrant accent colors',
    category: 'modern',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/modern-5.png',
    colors: ['#10b981', '#1f2937', '#f9fafb'],
    tags: ['neon', 'accent', 'modern', 'clean'],
  },

  // Creative Templates
  {
    id: 'creative-1',
    name: 'Portfolio Plus',
    description: 'Showcase your creative work alongside experience',
    category: 'creative',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/creative-1.png',
    colors: ['#f43f5e', '#fafafa', '#18181b'],
    tags: ['portfolio', 'designer', 'creative', 'visual'],
  },
  {
    id: 'creative-2',
    name: 'Artisan',
    description: 'Artistic layout for creative professionals',
    category: 'creative',
    layout: 'sidebar',
    hasPhoto: true,
    thumbnail: '/templates/creative-2.png',
    colors: ['#d946ef', '#fef3c7', '#1c1917'],
    tags: ['artistic', 'unique', 'colorful', 'creative'],
  },
  {
    id: 'creative-3',
    name: 'Bold Impact',
    description: 'Make a statement with bold typography',
    category: 'creative',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/creative-3.png',
    colors: ['#dc2626', '#fafafa', '#0a0a0a'],
    tags: ['bold', 'typography', 'statement', 'impactful'],
  },
  {
    id: 'creative-4',
    name: 'Geometric',
    description: 'Geometric shapes and patterns for visual interest',
    category: 'creative',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/creative-4.png',
    colors: ['#0891b2', '#f0fdfa', '#164e63'],
    tags: ['geometric', 'patterns', 'unique', 'designer'],
  },
  {
    id: 'creative-5',
    name: 'Watercolor',
    description: 'Soft artistic touches for creative fields',
    category: 'creative',
    layout: 'one-column',
    hasPhoto: true,
    thumbnail: '/templates/creative-5.png',
    colors: ['#6366f1', '#fdf4ff', '#312e81'],
    tags: ['artistic', 'soft', 'creative', 'unique'],
  },

  // Minimalist Templates
  {
    id: 'minimal-1',
    name: 'Pure Simple',
    description: 'Ultra-clean design with maximum readability',
    category: 'minimalist',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/minimal-1.png',
    colors: ['#18181b', '#fafafa', '#a1a1aa'],
    tags: ['minimal', 'clean', 'simple', 'readable'],
  },
  {
    id: 'minimal-2',
    name: 'Whitespace',
    description: 'Elegant use of negative space',
    category: 'minimalist',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/minimal-2.png',
    colors: ['#374151', '#ffffff', '#9ca3af'],
    tags: ['whitespace', 'elegant', 'minimal', 'airy'],
  },
  {
    id: 'minimal-3',
    name: 'Line Focus',
    description: 'Clean lines and subtle dividers',
    category: 'minimalist',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/minimal-3.png',
    colors: ['#0f172a', '#f8fafc', '#64748b'],
    tags: ['lines', 'organized', 'minimal', 'structured'],
  },
  {
    id: 'minimal-4',
    name: 'Mono Type',
    description: 'Monospace typography for a unique look',
    category: 'minimalist',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/minimal-4.png',
    colors: ['#171717', '#fafafa', '#525252'],
    tags: ['monospace', 'developer', 'minimal', 'unique'],
  },

  // Executive Templates
  {
    id: 'executive-1',
    name: 'C-Suite',
    description: 'Premium design for senior leadership',
    category: 'executive',
    layout: 'one-column',
    hasPhoto: true,
    thumbnail: '/templates/executive-1.png',
    colors: ['#1e3a5f', '#fafafa', '#b8860b'],
    tags: ['executive', 'premium', 'leadership', 'elegant'],
  },
  {
    id: 'executive-2',
    name: 'Board Ready',
    description: 'Sophisticated layout for board-level positions',
    category: 'executive',
    layout: 'two-column',
    hasPhoto: true,
    thumbnail: '/templates/executive-2.png',
    colors: ['#1c1917', '#faf5f0', '#a16207'],
    tags: ['board', 'sophisticated', 'executive', 'premium'],
  },
  {
    id: 'executive-3',
    name: 'Prestige',
    description: 'Luxurious design with gold accents',
    category: 'executive',
    layout: 'sidebar',
    hasPhoto: true,
    thumbnail: '/templates/executive-3.png',
    colors: ['#312e81', '#fefce8', '#ca8a04'],
    tags: ['luxury', 'gold', 'prestigious', 'elegant'],
  },
  {
    id: 'executive-4',
    name: 'Director',
    description: 'Authoritative design for director roles',
    category: 'executive',
    layout: 'one-column',
    hasPhoto: false,
    thumbnail: '/templates/executive-4.png',
    colors: ['#1f2937', '#ffffff', '#059669'],
    tags: ['director', 'authoritative', 'professional', 'clean'],
  },
];

export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(t => t.id === id);
};

export const getTemplatesByCategory = (category: Template['category']): Template[] => {
  return templates.filter(t => t.category === category);
};

export const getTemplatesByLayout = (layout: Template['layout']): Template[] => {
  return templates.filter(t => t.layout === layout);
};

export const searchTemplates = (query: string): Template[] => {
  const lowerQuery = query.toLowerCase();
  return templates.filter(t => 
    t.name.toLowerCase().includes(lowerQuery) ||
    t.description.toLowerCase().includes(lowerQuery) ||
    t.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};
