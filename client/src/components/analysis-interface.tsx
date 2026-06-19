import { useState, useRef, useCallback, useEffect } from "react";
import { Camera, Upload, RefreshCw, X, Loader2, AlertCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import { FaceCanvas } from "./face-canvas";
import { ScoreDisplay } from "./score-display";
import { MeasurementCards } from "./measurement-cards";
import type { AnalysisResult, LandmarkPoint } from "@shared/schema";
import { calculateGoldenRatioAnalysis, type ImageDimensions } from "@/lib/golden-ratio-calculator";

interface AnalysisInterfaceProps {
  activeTab: "camera" | "upload";
  onTabChange: (tab: "camera" | "upload") => void;
}

declare global {
  interface Window {
    FaceMesh: any;
  }
}

export function AnalysisInterface({ activeTab, onTabChange }: AnalysisInterfaceProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [landmarks, setLandmarks] = useState<LandmarkPoint[] | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [faceMeshReady, setFaceMeshReady] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const faceMeshRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pendingDimensionsRef = useRef<ImageDimensions | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const loadFaceMesh = async () => {
      try {
        const script1 = document.createElement('script');
        script1.src = 'https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js';
        script1.crossOrigin = 'anonymous';
        document.head.appendChild(script1);

        await new Promise((resolve) => {
          script1.onload = resolve;
        });

        await new Promise(resolve => setTimeout(resolve, 500));

        if (window.FaceMesh) {
          faceMeshRef.current = new window.FaceMesh({
            locateFile: (file: string) => {
              return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
            }
          });

          faceMeshRef.current.setOptions({
            maxNumFaces: 1,
            refineLandmarks: true,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5,
          });

          faceMeshRef.current.onResults((results: any) => {
            if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
              const faceLandmarks = results.multiFaceLandmarks[0];
              const normalizedLandmarks: LandmarkPoint[] = faceLandmarks.map((lm: any) => ({
                x: lm.x,
                y: lm.y,
                z: lm.z,
              }));
              setLandmarks(normalizedLandmarks);
              
              const dims = pendingDimensionsRef.current || { width: 640, height: 480 };
              const analysisResult = calculateGoldenRatioAnalysis(normalizedLandmarks, dims);
              setResult(analysisResult);
              setIsAnalyzing(false);
              pendingDimensionsRef.current = null;
            } else {
              setError("No face detected. Please ensure your face is clearly visible and well-lit.");
              setIsAnalyzing(false);
              pendingDimensionsRef.current = null;
            }
          });

          await faceMeshRef.current.initialize();
          setFaceMeshReady(true);
        }
      } catch (err) {
        console.error("Error loading FaceMesh:", err);
        setError("Failed to load face detection. Please refresh the page.");
      }
    };

    loadFaceMesh();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      setError(null);
      setIsCameraReady(false);
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsCameraActive(true);
        setResult(null);
        setLandmarks(null);
        setImageUrl(null);
        
        videoRef.current.onloadedmetadata = () => {
          if (videoRef.current) {
            videoRef.current.play().then(() => {
              setIsCameraReady(true);
            }).catch(err => {
              console.error("Video play error:", err);
            });
          }
        };
      }
    } catch (err) {
      setError("Unable to access camera. Please grant camera permissions.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
      videoRef.current.onloadedmetadata = null;
    }
    setIsCameraActive(false);
    setIsCameraReady(false);
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current || !faceMeshRef.current) return;

    const video = videoRef.current;
    
    if (video.videoWidth === 0 || video.videoHeight === 0) {
      setError("Camera not ready. Please wait a moment and try again.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    pendingDimensionsRef.current = { width: canvas.width, height: canvas.height };
    
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setImageUrl(dataUrl);

    stopCamera();

    try {
      await faceMeshRef.current.send({ image: canvas });
    } catch (err) {
      console.error("FaceMesh error:", err);
      setError("Failed to analyze face. Please try again.");
      setIsAnalyzing(false);
      pendingDimensionsRef.current = null;
    }
  };

  const handleFileUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError("Please upload an image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image too large. Please upload an image under 10MB.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResult(null);
    setLandmarks(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      setImageUrl(dataUrl);

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = async () => {
        if (!canvasRef.current || !faceMeshRef.current) {
          setError("Face detection not ready. Please wait and try again.");
          setIsAnalyzing(false);
          return;
        }

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setError("Failed to initialize canvas.");
          setIsAnalyzing(false);
          return;
        }

        const maxDim = 1024;
        let width = img.width;
        let height = img.height;
        
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = (height / width) * maxDim;
            width = maxDim;
          } else {
            width = (width / height) * maxDim;
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        
        pendingDimensionsRef.current = { width, height };

        try {
          await faceMeshRef.current.send({ image: canvas });
        } catch (err) {
          console.error("FaceMesh error:", err);
          setError("Failed to analyze face. Please try a different image with a clear, front-facing face.");
          setIsAnalyzing(false);
          pendingDimensionsRef.current = null;
        }
      };
      
      img.onerror = () => {
        setError("Failed to load image. Please try a different file.");
        setIsAnalyzing(false);
      };
      
      img.src = dataUrl;
    };
    
    reader.onerror = () => {
      setError("Failed to read file. Please try again.");
      setIsAnalyzing(false);
    };
    
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileUpload(file);
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const reset = () => {
    stopCamera();
    setResult(null);
    setLandmarks(null);
    setImageUrl(null);
    setError(null);
    pendingDimensionsRef.current = null;
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section className="px-4 md:px-8 pb-12 md:pb-16">
      <div className="max-w-7xl mx-auto">
        <Card className="overflow-hidden">
          <Tabs value={activeTab} onValueChange={(v) => onTabChange(v as "camera" | "upload")}>
            <div className="border-b border-border bg-muted/30 p-2">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="camera" className="gap-2" data-testid="tab-camera">
                  <Camera className="h-4 w-4" />
                  Camera
                </TabsTrigger>
                <TabsTrigger value="upload" className="gap-2" data-testid="tab-upload">
                  <Upload className="h-4 w-4" />
                  Upload
                </TabsTrigger>
              </TabsList>
            </div>

            <CardContent className="p-4 md:p-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                  <TabsContent value="camera" className="mt-0">
                    <div className="relative aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className={`w-full h-full object-cover ${!isCameraActive || imageUrl ? 'hidden' : ''}`}
                        data-testid="video-camera"
                      />
                      
                      {imageUrl && landmarks && (
                        <FaceCanvas
                          imageUrl={imageUrl}
                          landmarks={landmarks}
                          className="w-full h-full object-contain"
                        />
                      )}

                      {!isCameraActive && !imageUrl && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                          <Camera className="h-16 w-16 opacity-50" />
                          <p className="text-center px-4">
                            Click "Start Camera" to begin
                          </p>
                        </div>
                      )}

                      {isCameraActive && !isCameraReady && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <div className="flex flex-col items-center gap-3">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="text-sm text-muted-foreground">Initializing camera...</p>
                          </div>
                        </div>
                      )}

                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <div className="flex flex-col items-center gap-3">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="text-sm text-muted-foreground">Analyzing face...</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                      {!isCameraActive && !result ? (
                        <Button 
                          onClick={startCamera} 
                          disabled={!faceMeshReady}
                          data-testid="button-start-camera"
                        >
                          {faceMeshReady ? "Start Camera" : "Loading AI Model..."}
                        </Button>
                      ) : isCameraActive ? (
                        <>
                          <Button 
                            onClick={captureAndAnalyze} 
                            disabled={isAnalyzing || !isCameraReady} 
                            data-testid="button-capture"
                          >
                            {!isCameraReady ? "Waiting for camera..." : "Capture & Analyze"}
                          </Button>
                          <Button variant="outline" onClick={stopCamera} data-testid="button-stop-camera">
                            <X className="h-4 w-4 mr-2" />
                            Stop
                          </Button>
                        </>
                      ) : (
                        <Button onClick={reset} variant="outline" data-testid="button-reset">
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Try Again
                        </Button>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="upload" className="mt-0">
                    <div
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden transition-colors ${
                        isDragging
                          ? "border-2 border-dashed border-primary bg-primary/5"
                          : "border-2 border-dashed border-border bg-muted/30"
                      }`}
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                    >
                      {imageUrl && landmarks ? (
                        <FaceCanvas
                          imageUrl={imageUrl}
                          landmarks={landmarks}
                          className="w-full h-full object-contain"
                        />
                      ) : imageUrl ? (
                        <img src={imageUrl} alt="Uploaded" className="w-full h-full object-contain" />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-muted-foreground cursor-pointer"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload className="h-16 w-16 opacity-50" />
                          <div className="text-center px-4">
                            <p className="font-medium">Drag and drop an image</p>
                            <p className="text-sm mt-1">or click to browse</p>
                          </div>
                          <p className="text-xs">Supports JPG, PNG, WebP (max 10MB)</p>
                        </div>
                      )}

                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <div className="flex flex-col items-center gap-3">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <p className="text-sm text-muted-foreground">Analyzing face...</p>
                          </div>
                        </div>
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                        data-testid="input-file-upload"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                      {!result ? (
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          disabled={!faceMeshReady || isAnalyzing}
                          data-testid="button-select-file"
                        >
                          {faceMeshReady ? "Select Image" : "Loading AI Model..."}
                        </Button>
                      ) : (
                        <Button onClick={reset} variant="outline" data-testid="button-reset-upload">
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Upload Another
                        </Button>
                      )}
                    </div>
                  </TabsContent>

                  <canvas ref={canvasRef} className="hidden" />

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 border border-destructive/20 text-destructive text-sm"
                      >
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <span data-testid="text-error">{error}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-6">
                  <AnimatePresence mode="wait">
                    {result ? (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                      >
                        <ScoreDisplay result={result} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="placeholder"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center h-full min-h-[200px] text-center text-muted-foreground"
                      >
                        <div className="p-4 rounded-full bg-muted mb-4">
                          <Sparkles className="h-8 w-8 opacity-50" />
                        </div>
                        <p className="font-medium">Awaiting Analysis</p>
                        <p className="text-sm mt-1">
                          {activeTab === "camera" 
                            ? "Capture a photo to see your golden ratio score"
                            : "Upload an image to see your golden ratio score"
                          }
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </CardContent>
          </Tabs>
        </Card>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 0.2 }}
            >
              <MeasurementCards measurements={result.measurements} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
