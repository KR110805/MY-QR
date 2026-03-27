import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { QrCode, Zap, Palette, ArrowRight, Download, Layers, ShieldCheck } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-primary/20">
      
      {/* Modern Top Nav */}
      <header className="px-6 lg:px-14 h-20 flex items-center justify-between border-b bg-background/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex gap-2 items-center">
          <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
            <QrCode className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">QR Premium</span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground mr-6">
           <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
           <Link href="#use-cases" className="hover:text-foreground transition-colors">Use Cases</Link>
           <Link href="#faq" className="hover:text-foreground transition-colors">FAQ</Link>
        </nav>
        <Link href="/generate">
          <Button className="rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-xl transition-all hover:-translate-y-0.5 font-semibold">
            Go to Studio
          </Button>
        </Link>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40">
          <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-[600px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-3xl rounded-b-full pointer-events-none" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground font-medium text-sm mb-8 border shadow-sm">
               <Zap className="w-4 h-4 text-amber-500" />
               New: Export high-resolution transparent SVGs
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-extrabold tracking-tight max-w-5xl mx-auto mb-8 bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/60 leading-tight">
              Create Beautiful Custom <br className="hidden lg:block"/> QR Codes in Seconds
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Build your unique brand identity with highly customizable, print-ready, and premium QR codes. No design skills required. Completely free.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/generate">
                <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-2xl shadow-primary/25 hover:scale-105 transition-transform duration-300 gap-2">
                  Generate Free QR Code <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full bg-background/50 backdrop-blur">
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section id="features" className="py-24 bg-muted/30 border-y">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Why choose QR Premium?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to create professional barcodes for your business, events, and personal portfolio.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[
                {
                  icon: <Palette className="w-10 h-10 text-primary" />,
                  title: "Deep Customization",
                  desc: "Change dot styles, corner shapes, add gradients, and seamlessly embed your logo in seconds."
                },
                {
                  icon: <Download className="w-10 h-10 text-primary" />,
                  title: "Export Quality",
                  desc: "Download in pixel-perfect PNG or infinitely scalable SVG for professional printing and publishing."
                },
                {
                  icon: <Layers className="w-10 h-10 text-primary" />,
                  title: "Multiple Use Cases",
                  desc: "Support for URLs, vCards, WiFi access, Payments (UPI), WhatsApp, SMS, and rich social links."
                }
              ].map((f, i) => (
                <Card key={i} className="bg-background/50 backdrop-blur shadow-sm border-primary/10 hover:border-primary/30 transition-colors">
                  <CardContent className="p-8 pb-10 flex flex-col items-center text-center gap-4">
                    <div className="p-4 bg-primary/10 rounded-2xl mb-2">
                      {f.icon}
                    </div>
                    <h3 className="text-xl font-bold">{f.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases / FAQ / Footer */}
        <section className="py-24">
           <div className="container mx-auto px-4 text-center max-w-3xl">
             <ShieldCheck className="w-16 h-16 text-primary mx-auto mb-6" />
             <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Ready to upgrade your links?</h2>
             <p className="text-lg text-muted-foreground mb-10">
               Join thousands of modern creators, startups, and restaurants standing out with QR Premium.
             </p>
             <Link href="/generate">
                <Button size="lg" className="h-14 px-10 text-lg rounded-full shadow-2xl hover:scale-105 transition-transform duration-300">
                  Open Studio Designer
                </Button>
              </Link>
           </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t py-12 bg-muted/20">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p>© {new Date().getFullYear()} Premium QR Code Generator. Built for the modern web.</p>
        </div>
      </footer>
    </div>
  )
}
