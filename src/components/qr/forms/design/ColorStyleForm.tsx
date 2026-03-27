"use client"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useQRStore } from "@/store/useQRStore"

export function ColorStyleForm() {
  const { designOptions, setDesignOptions } = useQRStore();

  const handleColorChange = (key: 'dotsOptions' | 'backgroundOptions', color: string) => {
    setDesignOptions({
      [key]: { ...designOptions[key], color }
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Foreground Color */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Foreground Color</Label>
        <div className="flex items-center gap-4">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden border shadow-sm flex items-center justify-center cursor-pointer">
            <input 
              type="color" 
              value={designOptions.dotsOptions?.color || "#000000"} 
              onChange={(e) => handleColorChange('dotsOptions', e.target.value)}
              className="absolute inset-[-20%] w-[140%] h-[140%] cursor-pointer border-0 p-0"
            />
          </div>
          <span className="text-sm font-mono text-muted-foreground uppercase">{designOptions.dotsOptions?.color || "#000000"}</span>
        </div>
      </div>

      {/* Background Color */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Background Color</Label>
        <div className="flex items-center gap-4">
          <div className="relative w-10 h-10 rounded-lg overflow-hidden border shadow-sm flex items-center justify-center cursor-pointer bg-checkerboard">
            <input 
              type="color" 
              value={designOptions.backgroundOptions?.color || "#ffffff"} 
              onChange={(e) => handleColorChange('backgroundOptions', e.target.value)}
              className="absolute inset-[-20%] w-[140%] h-[140%] cursor-pointer border-0 p-0"
            />
          </div>
          <span className="text-sm font-mono text-muted-foreground uppercase">{designOptions.backgroundOptions?.color || "#ffffff"}</span>
        </div>
        <p className="text-xs text-muted-foreground">Tip: For an exported PNG to have a transparent background, remove the background in Advanced Settings.</p>
      </div>

      {/* Margin */}
      <div className="space-y-4 pt-4 border-t">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">Padding (Quiet Zone)</Label>
          <span className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">{designOptions.margin}px</span>
        </div>
        <Slider 
          value={[designOptions.margin || 0]} 
          min={0} max={50} step={2}
          onValueChange={(val) => setDesignOptions({ margin: val[0] })}
        />
      </div>

    </div>
  )
}
