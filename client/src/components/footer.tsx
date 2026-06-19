import { Sparkles, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-md bg-primary/10">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <span className="font-serif font-semibold">Golden Ratio</span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center">
            AI-powered facial proportion analysis using the divine proportion (φ = 1.618)
          </p>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" />
            <span>for science</span>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            This tool is for educational and entertainment purposes only. 
            Beauty cannot be quantified by mathematical ratios.
          </p>
        </div>
      </div>
    </footer>
  );
}
