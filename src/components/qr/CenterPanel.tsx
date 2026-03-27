"use client"

import React, { useEffect, useRef, useState, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Copy, RefreshCw } from "lucide-react"
import { useQRStore } from "@/store/useQRStore"
import { cn } from "@/lib/utils"
import * as htmlToImage from "html-to-image"

export function CenterPanel() {
  const { designOptions, qrDataString, frame, resetDesign } = useQRStore();
  const [qrCode, setQrCode] = useState<any>(null);
  
  const qrRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initQR = async () => {
      const QRCodeStyling = (await import("qr-code-styling")).default;
      const qr = new QRCodeStyling({
        ...designOptions,
        data: qrDataString || "https://example.com"
      });
      setQrCode(qr);
    };
    initQR();
  }, []);

  useEffect(() => {
    if (qrCode && qrRef.current) {
      qrRef.current.innerHTML = '';
      qrCode.update({
        ...designOptions,
        data: qrDataString || "https://example.com"
      });
      qrCode.append(qrRef.current);
    }
  }, [qrCode, designOptions, qrDataString]);

  const handleDownload = useCallback(async (ext: "png" | "svg") => {
    if (frame.style === "none" && qrCode) {
      if (ext === "png") {
        qrCode.download({ extension: "png", name: "premium-qr" });
      } else {
        qrCode.download({ extension: "svg", name: "premium-qr" });
      }
      return;
    }

    if (!containerRef.current) return;
    
    try {
      const dataUrl = ext === 'png' 
        ? await htmlToImage.toPng(containerRef.current, { pixelRatio: 3 })
        : await htmlToImage.toSvg(containerRef.current);
        
      const link = document.createElement('a');
      link.download = `premium-qr-framed.${ext}`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to export image", err);
    }
  }, [frame.style, qrCode]);

  return (
    <Card className="h-full flex flex-col shadow-sm border-primary/20 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] pointer-events-none" />
      
      <div className="flex justify-end p-4 relative z-20">
        <Button variant="ghost" size="sm" onClick={resetDesign} className="text-muted-foreground hover:text-foreground">
          <RefreshCw className="w-4 h-4 mr-2" /> Reset Design
        </Button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 relative z-10 overflow-y-auto">
        
        <div className="relative">
          <div 
            ref={containerRef}
            className={cn(
              "flex flex-col items-center justify-center transition-transform duration-300 hover:scale-[1.02] mx-auto",
              frame.style === 'none' ? "bg-transparent w-full max-w-[320px]" : "shadow-2xl border rounded-[2rem] p-6 w-[340px] max-w-[90vw]"
            )}
            style={{
              backgroundColor: frame.style !== 'none' ? frame.backgroundColor : 'transparent',
              color: frame.style !== 'none' ? frame.textColor : 'inherit'
            }}
          >
            {frame.style === 'top-label' && (
              <div className="w-full text-center pb-5 font-bold tracking-wider text-xl break-words" style={{ color: frame.textColor }}>
                {frame.text}
              </div>
            )}
            
            <div className={cn(
              "flex items-center justify-center bg-white aspect-square", 
              frame.style === 'none' ? "w-full h-full rounded-[2rem] shadow-2xl border p-4" : "w-full rounded-2xl p-3 shadow-inner"
            )}>
              {/* Scale canvas down visually to fit wrapper but keep high resolution */}
               <div ref={qrRef} className="w-full h-full flex items-center justify-center overflow-hidden [&>canvas]:max-w-full [&>canvas]:max-h-full [&>svg]:max-w-full [&>svg]:max-h-full" />
            </div>

            {frame.style === 'bottom-label' && (
              <div className="w-full text-center pt-5 font-bold tracking-wider text-xl break-words" style={{ color: frame.textColor }}>
                {frame.text}
              </div>
            )}
          </div>
          
          {frame.style === 'tooltip' && (
            <div 
              className="w-full max-w-[200px] text-center py-3 px-6 font-bold tracking-wider shadow-2xl rounded-b-[2rem] text-lg mx-auto relative -mt-4 z-0 transition-transform hover:scale-[1.02]"
              style={{ backgroundColor: frame.backgroundColor, color: frame.textColor }}
            >
              {frame.text}
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <Button size="lg" className="gap-2 shadow-lg rounded-full" onClick={() => handleDownload("png")}>
            <Download className="h-4 w-4" /> Download PNG
          </Button>
          <Button size="lg" variant="outline" className="gap-2 bg-background shadow-sm rounded-full" onClick={() => handleDownload("svg")}>
            <Copy className="h-4 w-4" /> Download SVG
          </Button>
        </div>
      </div>
    </Card>
  )
}
