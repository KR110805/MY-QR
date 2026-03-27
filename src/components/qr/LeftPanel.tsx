"use client"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Link2, Type, Mail, Phone, MessageSquare, Smartphone, Wifi, Contact, CreditCard, Share2 } from "lucide-react"
import { useQRStore, ContentType } from "@/store/useQRStore"

import { UrlForm } from "./forms/UrlForm"
import { TextForm } from "./forms/TextForm"
import { EmailForm } from "./forms/EmailForm"
import { PhoneForm } from "./forms/PhoneForm"
import { SmsForm } from "./forms/SmsForm"
import { WhatsAppForm } from "./forms/WhatsAppForm"
import { WifiForm } from "./forms/WifiForm"
import { VCardForm } from "./forms/VCardForm"
import { UpiForm } from "./forms/UpiForm"
import { SocialForm } from "./forms/SocialForm"

const tabItems: { value: ContentType; label: string; icon: React.ReactNode }[] = [
  { value: "url", label: "URL", icon: <Link2 className="w-4 h-4" /> },
  { value: "text", label: "Text", icon: <Type className="w-4 h-4" /> },
  { value: "email", label: "Email", icon: <Mail className="w-4 h-4" /> },
  { value: "phone", label: "Phone", icon: <Phone className="w-4 h-4" /> },
  { value: "sms", label: "SMS", icon: <MessageSquare className="w-4 h-4" /> },
  { value: "whatsapp", label: "WhatsApp", icon: <Smartphone className="w-4 h-4" /> },
  { value: "wifi", label: "WiFi", icon: <Wifi className="w-4 h-4" /> },
  { value: "vcard", label: "vCard", icon: <Contact className="w-4 h-4" /> },
  { value: "upi", label: "UPI", icon: <CreditCard className="w-4 h-4" /> },
  { value: "social", label: "Social", icon: <Share2 className="w-4 h-4" /> },
];

export function LeftPanel() {
  const { contentType, setContentType } = useQRStore();

  return (
    <Card className="h-full flex flex-col shadow-sm border overflow-hidden">
      <CardHeader className="pb-3 border-b bg-muted/10">
        <CardTitle className="text-lg">Content type</CardTitle>
      </CardHeader>
      
      <Tabs 
        value={contentType} 
        onValueChange={(val) => setContentType(val as ContentType)}
        className="flex-1 flex flex-col"
      >
        <ScrollArea className="w-full whitespace-nowrap border-b bg-background">
          <TabsList className="w-full flex justify-start h-auto p-2 bg-transparent">
            {tabItems.map((tab) => (
              <TabsTrigger 
                key={tab.value} 
                value={tab.value}
                className="flex items-center gap-2 px-3 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
              >
                {tab.icon}
                <span>{tab.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <ScrollBar orientation="horizontal" className="h-1.5" />
        </ScrollArea>

        <CardContent className="flex-1 overflow-y-auto p-4 md:p-6 bg-background">
          <TabsContent value="url" className="m-0 focus-visible:ring-0"><UrlForm /></TabsContent>
          <TabsContent value="text" className="m-0 focus-visible:ring-0"><TextForm /></TabsContent>
          <TabsContent value="email" className="m-0 focus-visible:ring-0"><EmailForm /></TabsContent>
          <TabsContent value="phone" className="m-0 focus-visible:ring-0"><PhoneForm /></TabsContent>
          <TabsContent value="sms" className="m-0 focus-visible:ring-0"><SmsForm /></TabsContent>
          <TabsContent value="whatsapp" className="m-0 focus-visible:ring-0"><WhatsAppForm /></TabsContent>
          <TabsContent value="wifi" className="m-0 focus-visible:ring-0"><WifiForm /></TabsContent>
          <TabsContent value="vcard" className="m-0 focus-visible:ring-0"><VCardForm /></TabsContent>
          <TabsContent value="upi" className="m-0 focus-visible:ring-0"><UpiForm /></TabsContent>
          <TabsContent value="social" className="m-0 focus-visible:ring-0"><SocialForm /></TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  )
}
