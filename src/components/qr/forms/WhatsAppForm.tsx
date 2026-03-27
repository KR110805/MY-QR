"use client"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useQRStore } from "@/store/useQRStore"

export function WhatsAppForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: "phone" | "message", value: string) => {
    const newData = { ...(contentData.whatsapp || { phone: "", message: "" }), [field]: value };
    setContentData({ whatsapp: newData });
    
    // WhatsApp format: https://wa.me/<number>?text=<urlencodedtext>
    // Numbers should only have digits, no + or spaces in the URL
    const cleanPhone = newData.phone.replace(/[^0-9]/g, '');
    let url = `https://wa.me/${cleanPhone}`;
    if (newData.message) {
      url += `?text=${encodeURIComponent(newData.message)}`;
    }
    
    setQRDataString(url);
  };

  const data = contentData.whatsapp || { phone: "", message: "" };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="wa-phone" className="text-sm font-semibold">WhatsApp Number</Label>
        <div className="flex gap-2">
          <Input 
            id="wa-phone" type="tel" placeholder="12345678900" 
            value={data.phone} onChange={(e) => handleChange("phone", e.target.value)} 
          />
        </div>
        <p className="text-xs text-muted-foreground">Include country code without + or 00 (e.g., 1 for US).</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="wa-message" className="text-sm font-semibold">Pre-filled Message <span className="text-muted-foreground font-normal">(optional)</span></Label>
        <Textarea 
          id="wa-message" placeholder="I would like to inquire about..." 
          value={data.message} onChange={(e) => handleChange("message", e.target.value)} 
          className="min-h-[100px]"
        />
      </div>
    </div>
  )
}
