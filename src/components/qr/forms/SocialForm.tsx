"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useQRStore, QRContentData } from "@/store/useQRStore"
import { Camera, Briefcase, Code, MessageCircle, PlaySquare, Globe } from "lucide-react"

export function SocialForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: keyof Required<QRContentData>["social"], value: string) => {
    const defaultData = { instagram: "", linkedin: "", github: "", twitter: "", youtube: "", portfolio: "" };
    const newData = { ...(contentData.social || defaultData), [field]: value };
    setContentData({ social: newData });
    
    // Create a Linktree-like payload for now since QR limits data.
    // In a real SaaS, this would generate a unique short URL like https://qr.app/social/<id>
    const lines = Object.entries(newData).filter(([_, v]) => v).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join("\n");
    setQRDataString(lines || "No social links configured.");
  };

  const data = contentData.social || { instagram: "", linkedin: "", github: "", twitter: "", youtube: "", portfolio: "" };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="relative">
          <Camera className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Instagram URL" value={data.instagram} onChange={(e) => handleChange("instagram", e.target.value)} />
        </div>
        <div className="relative">
          <Briefcase className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="LinkedIn URL" value={data.linkedin} onChange={(e) => handleChange("linkedin", e.target.value)} />
        </div>
        <div className="relative">
          <Code className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="GitHub URL" value={data.github} onChange={(e) => handleChange("github", e.target.value)} />
        </div>
        <div className="relative">
          <MessageCircle className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Twitter/X URL" value={data.twitter} onChange={(e) => handleChange("twitter", e.target.value)} />
        </div>
        <div className="relative">
          <PlaySquare className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="YouTube URL" value={data.youtube} onChange={(e) => handleChange("youtube", e.target.value)} />
        </div>
        <div className="relative">
          <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Portfolio Website" value={data.portfolio} onChange={(e) => handleChange("portfolio", e.target.value)} />
        </div>
      </div>
      <p className="text-xs text-muted-foreground pt-2">
        A multi-link smart page feature is required to host all links under one scannable QR. This currently encodes standard text.
      </p>
    </div>
  )
}
