"use client"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Palette, Shapes, Image as ImageIcon, LayoutTemplate, SquareDashedBottom } from "lucide-react"

import { ColorStyleForm } from "./forms/design/ColorStyleForm"
import { ShapeForm } from "./forms/design/ShapeForm"
import { LogoForm } from "./forms/design/LogoForm"
import { FrameForm } from "./forms/design/FrameForm"
import { PresetsGallery } from "./forms/design/PresetsGallery"

export function RightPanel() {
  return (
    <Card className="h-full flex flex-col shadow-sm border overflow-hidden">
      <CardHeader className="pb-3 border-b bg-muted/10">
        <CardTitle className="text-lg">Design Studio</CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto p-0 scroll-smooth">
        <Accordion type="single" collapsible className="w-full" defaultValue="colors">
          
          <AccordionItem value="colors" className="border-b-0">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 data-[state=open]:bg-muted/50">
              <div className="flex items-center gap-2 font-semibold">
                <Palette className="w-4 h-4 text-primary" />
                Colors & Base Style
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 py-4 bg-background border-b border-border/50">
              <ColorStyleForm />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="shapes" className="border-b-0">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 data-[state=open]:bg-muted/50 border-t">
               <div className="flex items-center gap-2 font-semibold">
                <Shapes className="w-4 h-4 text-primary" />
                Shapes & Corners
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 py-4 bg-background border-b border-border/50">
              <ShapeForm />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="logo" className="border-b-0">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 data-[state=open]:bg-muted/50 border-t">
               <div className="flex items-center gap-2 font-semibold">
                <ImageIcon className="w-4 h-4 text-primary" />
                Logo Embedding
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 py-4 bg-background border-b border-border/50">
              <LogoForm />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="frame" className="border-b-0">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 data-[state=open]:bg-muted/50 border-t">
               <div className="flex items-center gap-2 font-semibold">
                <SquareDashedBottom className="w-4 h-4 text-primary" />
                Frames & Labels
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 py-4 bg-background border-b border-border/50">
              <FrameForm />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="presets" className="border-b-0">
            <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 data-[state=open]:bg-muted/50 border-t">
               <div className="flex items-center gap-2 font-semibold">
                <LayoutTemplate className="w-4 h-4 text-primary" />
                Template Presets
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 py-4 bg-background">
              <PresetsGallery />
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </CardContent>
    </Card>
  )
}
