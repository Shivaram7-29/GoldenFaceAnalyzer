import { Camera, Upload, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onCameraClick: () => void;
  onUploadClick: () => void;
}

export function HeroSection({ onCameraClick, onUploadClick }: HeroSectionProps) {
  return (
    <section className="relative pt-24 md:pt-32 pb-12 md:pb-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Analysis</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4" data-testid="text-hero-title">
            Discover Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">
              Golden Ratio
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Analyze your facial proportions using advanced AI face detection. 
            See how closely your features align with the divine proportion (φ = 1.618).
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={onCameraClick}
            className="w-full sm:w-auto gap-2 text-base"
            data-testid="button-hero-camera"
          >
            <Camera className="h-5 w-5" />
            Use Camera
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={onUploadClick}
            className="w-full sm:w-auto gap-2 text-base"
            data-testid="button-hero-upload"
          >
            <Upload className="h-5 w-5" />
            Upload Photo
          </Button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 grid grid-cols-3 gap-4 md:gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "468", label: "Facial Landmarks" },
            { value: "5", label: "Measurements" },
            { value: "1.618", label: "Golden Ratio" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-serif text-2xl md:text-3xl font-bold text-primary" data-testid={`text-stat-${index}`}>
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
