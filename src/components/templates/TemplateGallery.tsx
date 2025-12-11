import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { templates, searchTemplates } from '@/data/templates';
import type { Template } from '@/types/resume';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { TemplatePreviewCard } from './TemplatePreviewCard';
import {
  Search,
  Filter,
  Grid3X3,
  LayoutList,
  Check,
  Eye,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface TemplateGalleryProps {
  onSelectTemplate: (templateId: string) => void;
  selectedTemplateId?: string;
}

const categories = [
  { id: 'all', label: 'All Templates' },
  { id: 'professional', label: 'Professional' },
  { id: 'modern', label: 'Modern' },
  { id: 'creative', label: 'Creative' },
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'executive', label: 'Executive' },
];

const layouts = [
  { id: 'all', label: 'All Layouts' },
  { id: 'one-column', label: 'One Column' },
  { id: 'two-column', label: 'Two Column' },
  { id: 'sidebar', label: 'Sidebar' },
];

const ITEMS_PER_PAGE = 9;

export const TemplateGallery = ({ onSelectTemplate, selectedTemplateId }: TemplateGalleryProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLayout, setSelectedLayout] = useState('all');
  const [hasPhotoFilter, setHasPhotoFilter] = useState<boolean | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredTemplates = useMemo(() => {
    let result = searchQuery ? searchTemplates(searchQuery) : [...templates];

    if (selectedCategory !== 'all') {
      result = result.filter(t => t.category === selectedCategory);
    }

    if (selectedLayout !== 'all') {
      result = result.filter(t => t.layout === selectedLayout);
    }

    if (hasPhotoFilter !== null) {
      result = result.filter(t => t.hasPhoto === hasPhotoFilter);
    }

    return result;
  }, [searchQuery, selectedCategory, selectedLayout, hasPhotoFilter]);

  const totalPages = Math.ceil(filteredTemplates.length / ITEMS_PER_PAGE);
  const paginatedTemplates = filteredTemplates.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedLayout('all');
    setHasPhotoFilter(null);
    setCurrentPage(1);
  };

  const activeFiltersCount = [
    selectedCategory !== 'all',
    selectedLayout !== 'all',
    hasPhotoFilter !== null,
  ].filter(Boolean).length;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-foreground mb-2">Template Gallery</h1>
        <p className="text-muted-foreground">
          Choose from {templates.length} professionally designed templates
        </p>
      </motion.div>

      {/* Search & Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6 space-y-4"
      >
        {/* Search Bar */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="relative"
          >
            <Filter className="w-4 h-4" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </Button>
          <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2.5 transition-colors",
                viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
              )}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2.5 transition-colors",
                viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
              )}
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-card border border-border rounded-xl p-4 overflow-hidden"
            >
              <div className="flex flex-wrap gap-6">
                {/* Category Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setCurrentPage(1);
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm transition-all",
                          selectedCategory === cat.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-accent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Layout Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Layout</label>
                  <div className="flex flex-wrap gap-2">
                    {layouts.map((layout) => (
                      <button
                        key={layout.id}
                        onClick={() => {
                          setSelectedLayout(layout.id);
                          setCurrentPage(1);
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm transition-all",
                          selectedLayout === layout.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-accent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {layout.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Photo Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Photo</label>
                  <div className="flex gap-2">
                    {[
                      { value: null, label: 'Any' },
                      { value: true, label: 'With Photo' },
                      { value: false, label: 'No Photo' },
                    ].map((option) => (
                      <button
                        key={String(option.value)}
                        onClick={() => {
                          setHasPhotoFilter(option.value);
                          setCurrentPage(1);
                        }}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-sm transition-all",
                          hasPhotoFilter === option.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-accent text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="mt-4 text-sm text-primary hover:underline flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  Clear all filters
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground">
          Showing {paginatedTemplates.length} of {filteredTemplates.length} templates
        </p>
      </div>

      {/* Template Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={cn(
          "mb-8",
          viewMode === 'grid'
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        )}
      >
        {paginatedTemplates.map((template, i) => (
          <TemplateCard
            key={template.id}
            template={template}
            isSelected={selectedTemplateId === template.id}
            viewMode={viewMode}
            onSelect={() => onSelectTemplate(template.id)}
            onPreview={() => setPreviewTemplate(template)}
            delay={i * 0.05}
          />
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            if (
              page === 1 ||
              page === totalPages ||
              (page >= currentPage - 1 && page <= currentPage + 1)
            ) {
              return (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                  className="w-9"
                >
                  {page}
                </Button>
              );
            } else if (page === currentPage - 2 || page === currentPage + 2) {
              return <span key={page} className="text-muted-foreground">...</span>;
            }
            return null;
          })}

          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Preview Modal */}
      <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{previewTemplate?.name}</DialogTitle>
          </DialogHeader>
          {previewTemplate && (
            <div className="grid md:grid-cols-2 gap-6">

              <div className="aspect-[3/4] bg-gradient-to-br from-accent/30 to-secondary rounded-lg overflow-hidden">
                {/* <div className="w-full h-full p-8 flex items-center justify-center">
                  <div className="w-full max-w-xs bg-card rounded-lg shadow-xl p-6">
                    <div className="h-4 w-1/2 bg-primary/20 rounded mb-2" />
                    <div className="h-2 w-3/4 bg-muted rounded mb-6" />
                    <div className="space-y-2">
                      {[...Array(6)].map((_, j) => (
                        <div key={j} className="h-2 bg-muted rounded" style={{ width: `${60 + Math.random() * 40}%` }} />
                      ))}
                    </div>
                  </div>
                </div> */}
                <TemplatePreviewCard template={previewTemplate} />
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground">{previewTemplate.description}</p>

                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-foreground">Category:</span>
                    <Badge variant="secondary" className="ml-2 capitalize">
                      {previewTemplate.category}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-foreground">Layout:</span>
                    <Badge variant="secondary" className="ml-2 capitalize">
                      {previewTemplate.layout.replace('-', ' ')}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-foreground">Photo:</span>
                    <Badge variant={previewTemplate.hasPhoto ? "default" : "secondary"} className="ml-2">
                      {previewTemplate.hasPhoto ? 'Included' : 'None'}
                    </Badge>
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium text-foreground block mb-2">Tags:</span>
                  <div className="flex flex-wrap gap-2">
                    {previewTemplate.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="capitalize">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium text-foreground block mb-2">Colors:</span>
                  <div className="flex gap-2">
                    {previewTemplate.colors.map((color, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-lg border border-border shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                <Button
                  variant="gradient"
                  className="w-full mt-4"
                  onClick={() => {
                    onSelectTemplate(previewTemplate.id);
                    setPreviewTemplate(null);
                  }}
                >
                  Use This Template
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

interface TemplateCardProps {
  template: Template;
  isSelected: boolean;
  viewMode: 'grid' | 'list';
  onSelect: () => void;
  onPreview: () => void;
  delay: number;
}

const TemplateCard = ({ template, isSelected, viewMode, onSelect, onPreview, delay }: TemplateCardProps) => {
  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay }}
        className={cn(
          "flex gap-4 p-4 bg-card border rounded-xl transition-all duration-300",
          isSelected
            ? "border-primary shadow-lg ring-2 ring-primary/20"
            : "border-border hover:border-primary/30 hover:shadow-md"
        )}
      >
        <div className="w-24 h-32 rounded-lg flex-shrink-0 overflow-hidden border border-border">
          <TemplatePreviewCard template={template} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground">{template.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{template.description}</p>
            </div>
            {isSelected && (
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Check className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary" className="capitalize text-xs">
              {template.category}
            </Badge>
            <Badge variant="outline" className="capitalize text-xs">
              {template.layout.replace('-', ' ')}
            </Badge>
          </div>
          <div className="flex gap-2 mt-3">
            <Button size="sm" variant="outline" onClick={onPreview}>
              <Eye className="w-3 h-3" />
              Preview
            </Button>
            <Button size="sm" variant={isSelected ? "secondary" : "default"} onClick={onSelect}>
              {isSelected ? 'Selected' : 'Use Template'}
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={cn(
        "group template-card",
        isSelected && "border-primary shadow-lg ring-2 ring-primary/20"
      )}
    >
      {/* Thumbnail */}
      <div className="aspect-[3/4] relative overflow-hidden">
        <div className="absolute inset-2 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 group-hover:scale-[0.98]">
          <TemplatePreviewCard template={template} />
        </div>

        {/* Selected Badge */}
        {isSelected && (
          <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg">
            <Check className="w-5 h-5 text-primary-foreground" />
          </div>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-foreground/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <Button variant="secondary" size="sm" onClick={onPreview}>
            <Eye className="w-4 h-4" />
            Preview
          </Button>
          <Button variant="default" size="sm" onClick={onSelect}>
            Use
          </Button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1">{template.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{template.description}</p>
        <div className="flex gap-2">
          <Badge variant="secondary" className="capitalize text-xs">
            {template.category}
          </Badge>
          <Badge variant="outline" className="capitalize text-xs">
            {template.layout.replace('-', ' ')}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
};
