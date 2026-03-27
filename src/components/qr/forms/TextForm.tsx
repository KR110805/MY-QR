"use client"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useQRStore } from "@/store/useQRStore"

export function TextForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setContentData({ text });
    setQRDataString(text || "Your text here");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="text" className="text-sm font-semibold">Message or Text</Label>
        <Textarea 
          id="text" 
          placeholder="Enter plain text, notes, or any string here..." 
          value={contentData.text || ""}
          onChange={handleChange}
          className="min-h-[150px] resize-y"
        />
        <p className="text-xs text-muted-foreground mt-2">
          This text will be displayed to the user when scanned.
        </p>
      </div>
    </div>
  )
}
