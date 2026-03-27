"use client"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useQRStore, FrameStyle } from "@/store/useQRStore"

export function FrameForm() {
  const { frame, setFrame } = useQRStore();

  return (
    <div className="space-y-6">
      
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Frame Style</Label>
        <Select value={frame.style} onValueChange={(val) => setFrame({ style: val as FrameStyle })}>
          <SelectTrigger>
            <SelectValue placeholder="Select frame style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">No Frame</SelectItem>
            <SelectItem value="bottom-label">Bottom Label Container</SelectItem>
            <SelectItem value="top-label">Top Label Container</SelectItem>
            <SelectItem value="tooltip">Tooltip Style</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {frame.style !== "none" && (
        <>
          <div className="space-y-2 pt-2 border-t">
            <Label className="text-sm font-semibold">Frame Text</Label>
            <Input 
              placeholder="SCAN ME" 
              value={frame.text} 
              onChange={(e) => setFrame({ text: e.target.value })} 
            />
          </div>

          <div className="space-y-3 pt-2">
            <Label className="text-sm font-semibold">Frame Background Color</Label>
            <div className="flex items-center gap-4">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border shadow-sm flex items-center justify-center cursor-pointer">
                <input 
                  type="color" 
                  value={frame.backgroundColor} 
                  onChange={(e) => setFrame({ backgroundColor: e.target.value })}
                  className="absolute inset-[-20%] w-[140%] h-[140%] cursor-pointer border-0 p-0"
                />
              </div>
              <span className="text-sm font-mono text-muted-foreground uppercase">{frame.backgroundColor}</span>
            </div>
          </div>
          
          <div className="space-y-3 pt-2">
            <Label className="text-sm font-semibold">Frame Text Color</Label>
            <div className="flex items-center gap-4">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border shadow-sm flex items-center justify-center cursor-pointer">
                <input 
                  type="color" 
                  value={frame.textColor} 
                  onChange={(e) => setFrame({ textColor: e.target.value })}
                  className="absolute inset-[-20%] w-[140%] h-[140%] cursor-pointer border-0 p-0"
                />
              </div>
              <span className="text-sm font-mono text-muted-foreground uppercase">{frame.textColor}</span>
            </div>
          </div>
        </>
      )}

    </div>
  )
}
