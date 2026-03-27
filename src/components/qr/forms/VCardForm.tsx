"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useQRStore, QRContentData } from "@/store/useQRStore"

export function VCardForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: keyof Required<QRContentData>["vcard"], value: string) => {
    const defaultData = { firstName: "", lastName: "", organization: "", title: "", phone: "", email: "", url: "", address: "" };
    const newData = { ...(contentData.vcard || defaultData), [field]: value };
    setContentData({ vcard: newData });
    
    const vcardString = `BEGIN:VCARD
VERSION:3.0
N:${newData.lastName};${newData.firstName}
FN:${newData.firstName} ${newData.lastName}
ORG:${newData.organization}
TITLE:${newData.title}
TEL:${newData.phone}
EMAIL:${newData.email}
URL:${newData.url}
ADR:;;${newData.address}
END:VCARD`;
    
    setQRDataString(vcardString);
  };

  const data = contentData.vcard || { firstName: "", lastName: "", organization: "", title: "", phone: "", email: "", url: "", address: "" };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs font-semibold">First Name</Label>
          <Input placeholder="John" value={data.firstName} onChange={(e) => handleChange("firstName", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-semibold">Last Name</Label>
          <Input placeholder="Doe" value={data.lastName} onChange={(e) => handleChange("lastName", e.target.value)} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs font-semibold">Company</Label>
          <Input placeholder="Acme Corp" value={data.organization} onChange={(e) => handleChange("organization", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-semibold">Job Title</Label>
          <Input placeholder="CEO" value={data.title} onChange={(e) => handleChange("title", e.target.value)} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs font-semibold">Phone</Label>
          <Input placeholder="+1 234 567 890" value={data.phone} onChange={(e) => handleChange("phone", e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-semibold">Email</Label>
          <Input placeholder="john@example.com" value={data.email} onChange={(e) => handleChange("email", e.target.value)} />
        </div>
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-semibold">Website URL</Label>
        <Input placeholder="https://johndoe.com" value={data.url} onChange={(e) => handleChange("url", e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label className="text-xs font-semibold">Address</Label>
        <Input placeholder="123 Main St, City, Country" value={data.address} onChange={(e) => handleChange("address", e.target.value)} />
      </div>
    </div>
  )
}
