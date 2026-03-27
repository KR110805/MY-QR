"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useQRStore, QRContentData } from "@/store/useQRStore"

export function UpiForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: keyof Required<QRContentData>["upi"], value: string) => {
    const defaultData = { id: "", name: "", amount: "", note: "" };
    const newData = { ...(contentData.upi || defaultData), [field]: value };
    setContentData({ upi: newData });
    
    // UPI format: upi://pay?pa=<id>&pn=<name>&am=<amount>&tn=<note>&cu=INR
    const params = new URLSearchParams();
    if(newData.id) params.append("pa", newData.id);
    if(newData.name) params.append("pn", newData.name);
    if(newData.amount) params.append("am", newData.amount);
    if(newData.note) params.append("tn", newData.note);
    params.append("cu", "INR");

    setQRDataString(`upi://pay?${params.toString()}`);
  };

  const data = contentData.upi || { id: "", name: "", amount: "", note: "" };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-sm font-semibold">UPI ID (VPA) *</Label>
        <Input placeholder="john@upi" value={data.id} onChange={(e) => handleChange("id", e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-semibold">Payee Name *</Label>
        <Input placeholder="John Doe" value={data.name} onChange={(e) => handleChange("name", e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-semibold">Amount <span className="text-muted-foreground font-normal">(optional)</span></Label>
          <Input type="number" placeholder="500.00" value={data.amount} onChange={(e) => handleChange("amount", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-semibold">Note <span className="text-muted-foreground font-normal">(optional)</span></Label>
          <Input placeholder="Payment" value={data.note} onChange={(e) => handleChange("note", e.target.value)} />
        </div>
      </div>
    </div>
  )
}
