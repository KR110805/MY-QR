"use client"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useQRStore } from "@/store/useQRStore"

export function EmailForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: "address" | "subject" | "message", value: string) => {
    const newEmail = { ...(contentData.email || { address: "", subject: "", message: "" }), [field]: value };
    setContentData({ email: newEmail });
    
    let mailto = `mailto:${newEmail.address}`;
    const params = new URLSearchParams();
    if (newEmail.subject) params.append("subject", newEmail.subject);
    if (newEmail.message) params.append("body", newEmail.message);
    const qs = params.toString();
    if (qs) mailto += `?${qs.replace(/\+/g, "%20")}`; // URLSearchParams uses +, mailto prefers %20
    
    setQRDataString(mailto);
  };

  const data = contentData.email || { address: "", subject: "", message: "" };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-semibold">Email Address</Label>
        <Input 
          id="email" type="email" placeholder="example@domain.com" 
          value={data.address} onChange={(e) => handleChange("address", e.target.value)} 
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject" className="text-sm font-semibold">Subject <span className="text-muted-foreground font-normal">(optional)</span></Label>
        <Input 
          id="subject" placeholder="Let's connect" 
          value={data.subject} onChange={(e) => handleChange("subject", e.target.value)} 
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="text-sm font-semibold">Message <span className="text-muted-foreground font-normal">(optional)</span></Label>
        <Textarea 
          id="message" placeholder="Hi there, I would like to..." 
          value={data.message} onChange={(e) => handleChange("message", e.target.value)} 
          className="min-h-[100px]"
        />
      </div>
    </div>
  )
}
