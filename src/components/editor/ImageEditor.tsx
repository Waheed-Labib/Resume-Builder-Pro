import { useState, useCallback } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Circle,
  Square,
  Contrast,
  Sun,
  Droplet,
  Image as ImageIcon,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageEditorProps {
  open: boolean;
  onClose: () => void;
  imageSrc: string;
  onSave: (croppedImage: string) => void;
}

interface FilterSettings {
  brightness: number;
  contrast: number;
  grayscale: number;
  blur: number;
  sepia: number;
}

const defaultFilters: FilterSettings = {
  brightness: 100,
  contrast: 100,
  grayscale: 0,
  blur: 0,
  sepia: 0,
};

export const ImageEditor = ({ open, onClose, imageSrc, onSave }: ImageEditorProps) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [cropShape, setCropShape] = useState<'rect' | 'round'>('round');
  const [filters, setFilters] = useState<FilterSettings>(defaultFilters);
  const [activeTab, setActiveTab] = useState<'crop' | 'filters'>('crop');

  const onCropComplete = useCallback((_: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const getFilterStyle = () => {
    return `brightness(${filters.brightness}%) contrast(${filters.contrast}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px) sepia(${filters.sepia}%)`;
  };

  const getCroppedImg = async (): Promise<string> => {
    if (!croppedAreaPixels) return imageSrc;

    const image = new Image();
    image.src = imageSrc;
    await new Promise((resolve) => (image.onload = resolve));

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return imageSrc;

    const size = Math.max(croppedAreaPixels.width, croppedAreaPixels.height);
    canvas.width = size;
    canvas.height = size;

    // Apply rotation
    ctx.translate(size / 2, size / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.translate(-size / 2, -size / 2);

    // Apply filters
    ctx.filter = getFilterStyle();

    // Draw cropped image
    ctx.drawImage(
      image,
      croppedAreaPixels.x,
      croppedAreaPixels.y,
      croppedAreaPixels.width,
      croppedAreaPixels.height,
      0,
      0,
      size,
      size
    );

    // Apply circular mask if needed
    if (cropShape === 'round') {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    return canvas.toDataURL('image/png');
  };

  const handleSave = async () => {
    const croppedImage = await getCroppedImg();
    onSave(croppedImage);
    onClose();
  };

  const handleReset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setFilters(defaultFilters);
  };

  const filterControls = [
    { key: 'brightness', label: 'Brightness', icon: Sun, min: 0, max: 200 },
    { key: 'contrast', label: 'Contrast', icon: Contrast, min: 0, max: 200 },
    { key: 'grayscale', label: 'Grayscale', icon: Droplet, min: 0, max: 100 },
    { key: 'blur', label: 'Blur', icon: ImageIcon, min: 0, max: 10 },
    { key: 'sepia', label: 'Sepia', icon: ImageIcon, min: 0, max: 100 },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Edit Profile Photo</DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-border pb-3">
          <button
            onClick={() => setActiveTab('crop')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeTab === 'crop'
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent"
            )}
          >
            Crop & Rotate
          </button>
          <button
            onClick={() => setActiveTab('filters')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeTab === 'filters'
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent"
            )}
          >
            Filters
          </button>
        </div>

        <div className="flex-1 min-h-0 grid md:grid-cols-[1fr,280px] gap-4">
          {/* Crop Area */}
          <div className="relative min-h-[300px] bg-foreground/5 rounded-lg overflow-hidden">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={1}
              cropShape={cropShape}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
              style={{
                containerStyle: { borderRadius: '0.5rem' },
                mediaStyle: { filter: getFilterStyle() },
              }}
            />
          </div>

          {/* Controls Panel */}
          <div className="space-y-4 overflow-y-auto pr-2">
            {activeTab === 'crop' ? (
              <>
                {/* Crop Shape */}
                <div className="space-y-2">
                  <Label>Crop Shape</Label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCropShape('round')}
                      className={cn(
                        "flex-1 p-3 rounded-lg border transition-colors flex items-center justify-center gap-2",
                        cropShape === 'round'
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:bg-accent"
                      )}
                    >
                      <Circle className="w-4 h-4" />
                      Circle
                    </button>
                    <button
                      onClick={() => setCropShape('rect')}
                      className={cn(
                        "flex-1 p-3 rounded-lg border transition-colors flex items-center justify-center gap-2",
                        cropShape === 'rect'
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border hover:bg-accent"
                      )}
                    >
                      <Square className="w-4 h-4" />
                      Square
                    </button>
                  </div>
                </div>

                {/* Zoom */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Zoom</Label>
                    <span className="text-sm text-muted-foreground">{zoom.toFixed(1)}x</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ZoomOut className="w-4 h-4 text-muted-foreground" />
                    <Slider
                      value={[zoom]}
                      onValueChange={([v]) => setZoom(v)}
                      min={1}
                      max={3}
                      step={0.1}
                      className="flex-1"
                    />
                    <ZoomIn className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>

                {/* Rotation */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Rotation</Label>
                    <span className="text-sm text-muted-foreground">{rotation}°</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setRotation((r) => r - 90)}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                    <Slider
                      value={[rotation]}
                      onValueChange={([v]) => setRotation(v)}
                      min={-180}
                      max={180}
                      step={1}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setRotation((r) => r + 90)}
                    >
                      <RotateCw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <>
                {filterControls.map((control) => (
                  <div key={control.key} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="flex items-center gap-2">
                        <control.icon className="w-4 h-4" />
                        {control.label}
                      </Label>
                      <span className="text-sm text-muted-foreground">
                        {filters[control.key as keyof FilterSettings]}
                        {control.key === 'blur' ? 'px' : '%'}
                      </span>
                    </div>
                    <Slider
                      value={[filters[control.key as keyof FilterSettings]]}
                      onValueChange={([v]) =>
                        setFilters((f) => ({ ...f, [control.key]: v }))
                      }
                      min={control.min}
                      max={control.max}
                      step={1}
                    />
                  </div>
                ))}

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setFilters(defaultFilters)}
                >
                  Reset Filters
                </Button>
              </>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={handleReset}>
            Reset All
          </Button>
          <Button variant="outline" onClick={onClose}>
            <X className="w-4 h-4" />
            Cancel
          </Button>
          <Button variant="gradient" onClick={handleSave}>
            <Check className="w-4 h-4" />
            Apply
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
