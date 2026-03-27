"use client"
import { Navbar } from "@/components/layout/Navbar";
import { LeftPanel } from "@/components/qr/LeftPanel";
import { CenterPanel } from "@/components/qr/CenterPanel";
import { RightPanel } from "@/components/qr/RightPanel";
import { motion } from "framer-motion";

export default function GeneratePage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/20 selection:bg-primary/20">
      <Navbar />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold tracking-tight">QR Studio</h1>
          <p className="text-muted-foreground mt-1">
            Customize and generate premium QR codes for your brand.
          </p>
        </motion.div>
        
        {/* 3 Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 h-[calc(100vh-12rem)] min-h-[800px]">
          
          <motion.div 
            initial={{ opacity: 0, x: -20, filter: "blur(4px)" }} 
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} 
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-6 overflow-hidden"
          >
            <LeftPanel />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }} 
            animate={{ opacity: 1, y: 0, scale: 1 }} 
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col overflow-hidden"
          >
            <CenterPanel />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20, filter: "blur(4px)" }} 
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }} 
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="lg:col-span-4 order-3 lg:order-3 flex flex-col gap-6 overflow-hidden"
          >
            <RightPanel />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
