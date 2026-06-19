import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { AnalysisInterface } from "@/components/analysis-interface";
import { EducationalSection } from "@/components/educational-section";
import { Footer } from "@/components/footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"camera" | "upload">("camera");
  const analysisRef = useRef<HTMLDivElement>(null);

  const scrollToAnalysis = () => {
    analysisRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCameraClick = () => {
    setActiveTab("camera");
    scrollToAnalysis();
  };

  const handleUploadClick = () => {
    setActiveTab("upload");
    scrollToAnalysis();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroSection 
          onCameraClick={handleCameraClick}
          onUploadClick={handleUploadClick}
        />
        
        <div ref={analysisRef}>
          <AnalysisInterface 
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
        
        <EducationalSection />
      </main>
      
      <Footer />
    </div>
  );
}
