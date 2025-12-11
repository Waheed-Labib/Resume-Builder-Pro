import type { Template } from '@/types/resume';

interface TemplatePreviewCardProps {
  template: Template;
}

export const TemplatePreviewCard = ({ template }: TemplatePreviewCardProps) => {
  const [primary, secondary, accent] = template.colors;
  
  // Different layouts based on template properties
  if (template.layout === 'two-column') {
    return (
      <div className="w-full h-full p-3 flex gap-2" style={{ backgroundColor: accent || '#f8fafc' }}>
        {/* Sidebar */}
        <div className="w-1/3 rounded-lg p-2" style={{ backgroundColor: primary }}>
          {template.hasPhoto && (
            <div className="w-8 h-8 rounded-full mx-auto mb-2" style={{ backgroundColor: accent || '#fff', opacity: 0.3 }} />
          )}
          <div className="h-1.5 w-3/4 mx-auto rounded mb-3" style={{ backgroundColor: '#ffffff50' }} />
          <div className="space-y-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-1 rounded" style={{ backgroundColor: '#ffffff30', width: `${60 + Math.random() * 30}%` }} />
            ))}
          </div>
        </div>
        {/* Main content */}
        <div className="flex-1 bg-card rounded-lg p-2">
          <div className="h-2 w-1/2 rounded mb-1" style={{ backgroundColor: primary + '40' }} />
          <div className="h-1 w-3/4 bg-muted rounded mb-3" />
          <div className="space-y-1.5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-1 bg-muted rounded" style={{ width: `${70 + Math.random() * 30}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (template.layout === 'sidebar') {
    return (
      <div className="w-full h-full flex" style={{ backgroundColor: secondary || '#1a1a1a' }}>
        {/* Dark sidebar */}
        <div className="w-2/5 p-2" style={{ backgroundColor: primary }}>
          {template.hasPhoto && (
            <div className="w-10 h-10 rounded-full mx-auto mb-2 border-2" style={{ borderColor: accent, backgroundColor: '#ffffff20' }} />
          )}
          <div className="h-1.5 w-3/4 mx-auto rounded mb-1" style={{ backgroundColor: '#fff' }} />
          <div className="h-1 w-1/2 mx-auto rounded mb-3" style={{ backgroundColor: accent }} />
          <div className="space-y-2 mt-3">
            <div className="h-1 rounded" style={{ backgroundColor: '#ffffff50' }} />
            <div className="h-1 rounded" style={{ backgroundColor: '#ffffff30', width: '80%' }} />
            <div className="h-1 rounded" style={{ backgroundColor: '#ffffff30', width: '60%' }} />
          </div>
        </div>
        {/* Main */}
        <div className="flex-1 bg-card p-2">
          <div className="border-l-2 pl-2 mb-2" style={{ borderColor: primary }}>
            <div className="h-1.5 w-1/3 rounded mb-1" style={{ backgroundColor: primary }} />
            <div className="h-1 w-full bg-muted rounded" />
          </div>
          <div className="space-y-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-1 bg-muted rounded" style={{ width: `${65 + Math.random() * 35}%` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // One-column layout (default) - varies by category
  if (template.category === 'minimalist') {
    return (
      <div className="w-full h-full bg-card p-3">
        <div className="border-b pb-2 mb-2" style={{ borderColor: primary + '30' }}>
          <div className="h-2.5 w-1/2 rounded mb-1" style={{ backgroundColor: secondary }} />
          <div className="h-1 w-1/3 rounded" style={{ backgroundColor: primary + '60' }} />
        </div>
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-2">
              <div className="w-1 h-full rounded" style={{ backgroundColor: primary + '30' }} />
              <div className="flex-1 space-y-0.5">
                <div className="h-1 rounded bg-muted" style={{ width: `${70 + Math.random() * 30}%` }} />
                <div className="h-1 rounded bg-muted/50" style={{ width: `${50 + Math.random() * 40}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (template.category === 'creative') {
    return (
      <div className="w-full h-full p-2" style={{ background: `linear-gradient(135deg, ${primary}15 0%, ${accent || primary}15 100%)` }}>
        <div className="bg-card rounded-lg p-2 h-full">
          {template.hasPhoto && (
            <div className="w-8 h-8 rounded-lg mx-auto mb-2" style={{ backgroundColor: primary + '30' }} />
          )}
          <div className="text-center mb-2">
            <div className="h-2 w-1/2 mx-auto rounded mb-1" style={{ backgroundColor: primary }} />
            <div className="h-1 w-1/3 mx-auto rounded" style={{ backgroundColor: accent || primary + '60' }} />
          </div>
          <div className="flex gap-1 justify-center mb-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-3 w-3 rounded-full" style={{ backgroundColor: [primary, secondary, accent || primary][i] + '40' }} />
            ))}
          </div>
          <div className="space-y-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-1 rounded bg-muted" style={{ width: `${60 + Math.random() * 40}%`, marginLeft: 'auto', marginRight: 'auto' }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (template.category === 'executive') {
    return (
      <div className="w-full h-full bg-card p-3">
        <div className="border-b-2 pb-2 mb-2" style={{ borderColor: accent || '#b8860b' }}>
          {template.hasPhoto && (
            <div className="float-right w-8 h-8 rounded border-2 ml-2" style={{ borderColor: accent || '#b8860b', backgroundColor: primary + '20' }} />
          )}
          <div className="h-2.5 w-2/3 rounded mb-1" style={{ backgroundColor: primary }} />
          <div className="h-1 w-1/2 rounded" style={{ backgroundColor: secondary }} />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-1">
            <div className="w-4 h-0.5 rounded" style={{ backgroundColor: accent || '#b8860b' }} />
            <div className="h-1.5 w-1/4 rounded" style={{ backgroundColor: primary + '80' }} />
          </div>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-1 bg-muted rounded" style={{ width: `${65 + Math.random() * 35}%` }} />
          ))}
        </div>
      </div>
    );
  }

  // Professional/Modern default
  return (
    <div className="w-full h-full bg-card p-3">
      <div className="mb-2 pb-2" style={{ borderBottom: `2px solid ${primary}` }}>
        {template.hasPhoto && (
          <div className="w-8 h-8 rounded-full mb-2 mx-auto" style={{ backgroundColor: primary + '30' }} />
        )}
        <div className="h-2 w-1/2 mx-auto rounded mb-1" style={{ backgroundColor: primary }} />
        <div className="h-1 w-1/3 mx-auto rounded" style={{ backgroundColor: secondary }} />
      </div>
      <div className="space-y-1.5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-1 bg-muted rounded" style={{ width: `${70 + Math.random() * 30}%` }} />
        ))}
      </div>
      <div className="mt-2 pt-2 border-t border-border">
        <div className="flex gap-1 flex-wrap">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-2 px-1 rounded-full" style={{ backgroundColor: primary + '20', width: `${20 + Math.random() * 15}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
};
