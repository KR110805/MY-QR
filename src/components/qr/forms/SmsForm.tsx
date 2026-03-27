"use client"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useQRStore } from "@/store/useQRStore"

export function SmsForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: "phone" | "message", value: string) => {
    const newSms = { ...(contentData.sms || { phone: "", message: "" }), [field]: value };
    setContentData({ sms: newSms });
    setQRDataString(`SMSTO:${newSms.phone}:${newSms.message}`);
  };

  const data = contentData.sms || { phone: "", message: "" };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="sms-phone" className="text-sm font-semibold">Phone Number</Label>
        <Input 
          id="sms-phone" type="tel" placeholder="+1 234 567 8900" 
          value={data.phone} onChange={(e) => handleChange("phone", e.target.value)} 
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="sms-message" className="text-sm font-semibold">Pre-filled Message</Label>
        <Textarea 
          id="sms-message" placeholder="Hi! I'm interested in..." 
          value={data.message} onChange={(e) => handleChange("message", e.target.value)} 
          className="min-h-[100px]"
        />
      </div>
    </div>
  )
}
