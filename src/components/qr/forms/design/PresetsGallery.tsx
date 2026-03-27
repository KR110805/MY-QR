"use client"
import { useQRStore } from "@/store/useQRStore"
import { Button } from "@/components/ui/button"

export function PresetsGallery() {
  const { loadPreset } = useQRStore();

  const applyMinimal = () => {
    loadPreset({
      dotsOptions: { type: "rounded", color: "#1e293b" },
      backgroundOptions: { color: "#ffffff" },
      cornersSquareOptions: { type: "extra-rounded", color: "#1e293b" },
      cornersDotOptions: { type: "dot", color: "#1e293b" },
    }, { style: "none", text: "SCAN", textColor: "#fff", backgroundColor: "#000" })
  }

  const applyLuxury = () => {
    loadPreset({
      dotsOptions: { type: "classy", color: "#d4af37" },
      backgroundOptions: { color: "#000000" },
      cornersSquareOptions: { type: "extra-rounded", color: "#d4af37" },
      cornersDotOptions: { type: "dot", color: "#d4af37" },
    })
  }

  const applyNeon = () => {
    loadPreset({
      dotsOptions: { type: "dots", color: "#00ffcc" },
      backgroundOptions: { color: "#0f172a" },
      cornersSquareOptions: { type: "square", color: "#ff00ff" },
      cornersDotOptions: { type: "square", color: "#ff00ff" },
    }, { style: "bottom-label", text: "CYBERPUNK", textColor: "#0f172a", backgroundColor: "#00ffcc" })
  }

  const applyBusiness = () => {
    loadPreset({
      dotsOptions: { type: "square", color: "#0f172a" },
      backgroundOptions: { color: "#f8fafc" },
      cornersSquareOptions: { type: "square", color: "#0f172a" },
      cornersDotOptions: { type: "square", color: "#0f172a" },
    }, { style: "bottom-label", text: "SCAN TO CONNECT", textColor: "#ffffff", backgroundColor: "#0f172a" })
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      <Button variant="outline" className="h-20 flex flex-col gap-1 items-center justify-center opacity-90 transition-opacity hover:opacity-100 border-primary/20 hover:border-primary/50" onClick={applyMinimal}>
        <span className="font-semibold text-sm">Minimal Dark</span>
        <span className="text-[10px] text-muted-foreground">Clean & Professional</span>
      </Button>
      
      <Button variant="outline" className="h-20 flex flex-col gap-1 items-center justify-center bg-black text-white hover:bg-black/80 hover:text-white border-yellow-500/30" onClick={applyLuxury}>
        <span className="font-semibold text-sm text-[#d4af37]">Luxury Gold</span>
        <span className="text-[10px] text-zinc-400">Premium Event</span>
      </Button>
      
      <Button variant="outline" className="h-20 flex flex-col gap-1 items-center justify-center bg-slate-900 text-white hover:bg-slate-800 hover:text-white border-cyan-400/50" onClick={applyNeon}>
        <span className="font-semibold text-sm text-[#00ffcc]">Neon Tech</span>
        <span className="text-[10px] text-zinc-400">Cyber Vibe</span>
      </Button>

      <Button variant="outline" className="h-20 flex flex-col gap-1 items-center justify-center bg-slate-100 text-slate-900 border-slate-300 hover:bg-slate-200" onClick={applyBusiness}>
        <span className="font-semibold text-sm">Corporate</span>
        <span className="text-[10px] text-slate-500">Bold & Readable</span>
      </Button>
    </div>
  )
}
