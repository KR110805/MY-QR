"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useQRStore } from "@/store/useQRStore"

export function UrlForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setContentData({ url });
    // basic auto-prepend for neatness, though actual validation could be better
    let finalString = url;
    if (url && !url.startsWith("http://") && !url.startsWith("https://")) {
      finalString = `https://${url}`;
    }
    setQRDataString(finalString || "https://example.com");
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="url" className="text-sm font-semibold">Website URL</Label>
        <Input 
          id="url" 
          placeholder="example.com" 
          value={contentData.url || ""}
          onChange={handleChange}
          className="h-12"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Your QR code will open this URL when scanned.
        </p>
      </div>
    </div>
  )
}
