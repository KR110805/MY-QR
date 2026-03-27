"use client"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { useQRStore } from "@/store/useQRStore"

export function LogoForm() {
  const { designOptions, setDesignOptions } = useQRStore();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setDesignOptions({ image: event.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const clearLogo = () => {
    setDesignOptions({ image: undefined });
  };

  return (
    <div className="space-y-6">
      
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Upload Logo</Label>
        <Input type="file" accept="image/png, image/jpeg, image/svg+xml" onChange={handleFileUpload} />
        {designOptions.image && (
          <button onClick={clearLogo} className="text-xs text-destructive hover:underline mt-2">
            Remove Logo
          </button>
        )}
      </div>

      <div className="space-y-4 pt-4 border-t opacity-100">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold">Logo Size</Label>
          <span className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">
            {Math.round((designOptions.imageOptions?.imageSize || 0.4) * 100)}%
          </span>
        </div>
        <Slider 
          value={[(designOptions.imageOptions?.imageSize || 0.4) * 100]} 
          min={10} max={60} step={2}
          onValueChange={(val) => setDesignOptions({ 
            imageOptions: { ...designOptions.imageOptions, imageSize: val[0] / 100 } 
          })}
        />
      </div>

      <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/40 mt-2">
        <div className="space-y-0.5">
          <Label className="text-sm font-medium">Clear Space Behind Logo</Label>
          <p className="text-[10px] text-muted-foreground leading-tight">Removes QR dots for logo clarity</p>
        </div>
        <Switch 
          checked={designOptions.imageOptions?.hideBackgroundDots} 
          onCheckedChange={(val) => setDesignOptions({ 
            imageOptions: { ...designOptions.imageOptions, hideBackgroundDots: val } 
          })} 
        />
      </div>

    </div>
  )
}
