import { Sparkles, Info } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-20 backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-4 px-4 md:px-8">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-md bg-primary/10">
            <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg md:text-xl tracking-tight" data-testid="text-logo">
              Golden Ratio
            </span>
            <span className="text-xs text-muted-foreground hidden md:block">Face Analysis</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" data-testid="button-info">
                <Info className="h-5 w-5" />
                <span className="sr-only">About</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl">About Golden Ratio</DialogTitle>
                <DialogDescription asChild>
                  <div className="space-y-4 pt-4 text-foreground/80">
                    <p>
                      The golden ratio (φ = 1.618...) is a mathematical proportion found throughout nature, art, and architecture. 
                      It's believed to represent ideal aesthetic proportions.
                    </p>
                    <p>
                      This tool uses AI-powered face detection with 468 facial landmarks to analyze 
                      how closely your facial proportions match the golden ratio.
                    </p>
                    <div className="p-4 rounded-md bg-primary/10 border border-primary/20">
                      <p className="text-sm font-medium text-primary">
                        φ = 1.618033988749895...
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        The Divine Proportion
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Note: Beauty is subjective and cannot be reduced to mathematical ratios. 
                      This tool is for educational and entertainment purposes only.
                    </p>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
