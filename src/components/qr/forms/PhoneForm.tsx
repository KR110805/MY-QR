"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useQRStore } from "@/store/useQRStore"

export function PhoneForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const phone = e.target.value;
    setContentData({ phone });
    setQRDataString(`tel:${phone}`);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-sm font-semibold">Phone Number</Label>
        <Input 
          id="phone" 
          type="tel"
          placeholder="+1 234 567 8900" 
          value={contentData.phone || ""}
          onChange={handleChange}
          className="h-12"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Scanning this QR code will prompt the device to call the number.
        </p>
      </div>
    </div>
  )
}
