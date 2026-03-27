"use client"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useQRStore } from "@/store/useQRStore"

export function ShapeForm() {
  const { designOptions, setDesignOptions } = useQRStore();

  const handleDotType = (val: string) => {
    setDesignOptions({ dotsOptions: { ...designOptions.dotsOptions, type: val as any } });
  };

  const handleCornerSquareType = (val: string) => {
    setDesignOptions({ cornersSquareOptions: { ...designOptions.cornersSquareOptions, type: val as any } });
  };

  const handleCornerDotType = (val: string) => {
    setDesignOptions({ cornersDotOptions: { ...designOptions.cornersDotOptions, type: val as any } });
  };

  return (
    <div className="space-y-6">
      
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Pattern Style</Label>
        <Select value={designOptions.dotsOptions?.type || "rounded"} onValueChange={handleDotType}>
          <SelectTrigger>
            <SelectValue placeholder="Select dot style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="square">Square (Classic)</SelectItem>
            <SelectItem value="rounded">Rounded</SelectItem>
            <SelectItem value="dots">Dots</SelectItem>
            <SelectItem value="classy">Classy</SelectItem>
            <SelectItem value="classy-rounded">Classy Rounded</SelectItem>
            <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 pt-2 border-t">
        <Label className="text-sm font-semibold">Corner Square Style</Label>
        <Select value={designOptions.cornersSquareOptions?.type || "extra-rounded"} onValueChange={handleCornerSquareType}>
          <SelectTrigger>
            <SelectValue placeholder="Select corner square style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="square">Square</SelectItem>
            <SelectItem value="dot">Dot / Circle</SelectItem>
            <SelectItem value="extra-rounded">Extra Rounded</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2 pt-2 border-t">
        <Label className="text-sm font-semibold">Corner Dot Style</Label>
        <Select value={designOptions.cornersDotOptions?.type || "dot"} onValueChange={handleCornerDotType}>
          <SelectTrigger>
            <SelectValue placeholder="Select corner dot style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="square">Square</SelectItem>
            <SelectItem value="dot">Dot / Circle</SelectItem>
          </SelectContent>
        </Select>
      </div>

    </div>
  )
}
