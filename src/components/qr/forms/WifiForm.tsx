"use client"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useQRStore } from "@/store/useQRStore"

export function WifiForm() {
  const { contentData, setContentData, setQRDataString } = useQRStore();

  const handleChange = (field: "ssid" | "password" | "encryption" | "hidden", value: any) => {
    const newData = { ...(contentData.wifi || { ssid: "", password: "", encryption: "WPA", hidden: false }), [field]: value };
    setContentData({ wifi: newData });
    
    // WIFI:T:WPA;S:mynetwork;P:mypassword;H:true;;
    let str = `WIFI:T:${newData.encryption};S:${newData.ssid};`;
    if (newData.encryption !== "nopass" && newData.password) {
      str += `P:${newData.password};`;
    }
    if (newData.hidden) {
      str += `H:true;`;
    }
    str += `;`;
    
    setQRDataString(str);
  };

  const data = contentData.wifi || { ssid: "", password: "", encryption: "WPA", hidden: false };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="wifi-ssid" className="text-sm font-semibold">Network Name (SSID)</Label>
        <Input 
          id="wifi-ssid" placeholder="My Home Network" 
          value={data.ssid} onChange={(e) => handleChange("ssid", e.target.value)} 
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
           <Label className="text-sm font-semibold">Encryption</Label>
           <Select value={data.encryption} onValueChange={(val) => handleChange("encryption", val)}>
            <SelectTrigger>
              <SelectValue placeholder="WPA/WPA2" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="WPA">WPA/WPA2</SelectItem>
              <SelectItem value="WEP">WEP</SelectItem>
              <SelectItem value="nopass">None</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="wifi-pass" className="text-sm font-semibold">Password</Label>
          <Input 
            id="wifi-pass" type="password" placeholder="Password" 
            value={data.password || ""} onChange={(e) => handleChange("password", e.target.value)} 
            disabled={data.encryption === "nopass"}
          />
        </div>
      </div>

      <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/40 mt-2">
        <div className="space-y-0.5">
          <Label htmlFor="wifi-hidden" className="text-sm font-medium">Hidden Network</Label>
          <p className="text-xs text-muted-foreground">Is this network hidden from scanning?</p>
        </div>
        <Switch 
          id="wifi-hidden" 
          checked={data.hidden} 
          onCheckedChange={(val) => handleChange("hidden", val)} 
        />
      </div>
    </div>
  )
}
