import { useEffect, useRef } from "react";
import type { LandmarkPoint } from "@shared/schema";
import { getMeasurementPoints } from "@/lib/golden-ratio-calculator";

interface FaceCanvasProps {
  imageUrl: string;
  landmarks: LandmarkPoint[];
  className?: string;
}

export function FaceCanvas({ imageUrl, landmarks, className }: FaceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current || landmarks.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      const containerRect = containerRef.current!.getBoundingClientRect();
      const scale = Math.min(
        containerRect.width / img.width,
        containerRect.height / img.height
      );

      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;
      const offsetX = (containerRect.width - scaledWidth) / 2;
      const offsetY = (containerRect.height - scaledHeight) / 2;

      canvas.width = containerRect.width;
      canvas.height = containerRect.height;

      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, scaledWidth, scaledHeight);

      const denormalizedLandmarks = landmarks.map(lm => ({
        x: offsetX + lm.x * scaledWidth,
        y: offsetY + lm.y * scaledHeight,
        z: lm.z,
      }));

      const { lines, points } = getMeasurementPoints(denormalizedLandmarks);

      ctx.lineWidth = 2;
      ctx.lineCap = 'round';

      lines.forEach(({ from, to, color }) => {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.8;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
      points.forEach(({ point, label, color }) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#000';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, point.x, point.y);
      });

      const legendItems = [
        { color: '#D4AF37', label: 'Face Frame' },
        { color: '#FFD700', label: 'Eyes' },
        { color: '#DAA520', label: 'Nose' },
        { color: '#B8860B', label: 'Mouth' },
        { color: '#F0E68C', label: 'Proportions' },
      ];

      const legendX = 10;
      const legendY = canvas.height - 10 - (legendItems.length * 18);
      
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.roundRect(legendX, legendY - 5, 100, legendItems.length * 18 + 10, 4);
      ctx.fill();

      legendItems.forEach((item, index) => {
        const y = legendY + index * 18 + 8;
        
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(legendX + 12, y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(item.label, legendX + 22, y);
      });
    };

    img.src = imageUrl;
  }, [imageUrl, landmarks]);

  return (
    <div ref={containerRef} className={className}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        data-testid="canvas-face-overlay"
      />
    </div>
  );
}
