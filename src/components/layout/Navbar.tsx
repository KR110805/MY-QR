import Link from "next/link";
import { QrCode, Code } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
        <Link href="/" className="flex gap-2 items-center transition-opacity hover:opacity-80">
          <div className="bg-primary/10 p-2 rounded-xl">
            <QrCode className="h-6 w-6 text-primary" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:inline-block">
            QR Premium
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/generate" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mr-2">
            Studio
          </Link>
          <div className="h-4 w-px bg-border hidden sm:block"></div>
          <ThemeSwitcher />
          <Button variant="ghost" size="icon" asChild>
            <Link href="https://github.com" target="_blank" rel="noreferrer">
              <Code className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
