import { useEffect, useState } from "react";
import { CheckCircle2, XCircle, MinusCircle, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import type { AnalysisResult } from "@shared/schema";
import { getVerdictLabel, getVerdictColor } from "@shared/schema";

interface ScoreDisplayProps {
  result: AnalysisResult;
}

export function ScoreDisplay({ result }: ScoreDisplayProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const { overallScore, verdict } = result;

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = overallScore / steps;
    
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= overallScore) {
        setDisplayScore(overallScore);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(current * 10) / 10);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [overallScore]);

  const getVerdictIcon = () => {
    switch (verdict) {
      case "excellent":
        return <Award className="h-5 w-5" />;
      case "good":
        return <CheckCircle2 className="h-5 w-5" />;
      case "average":
        return <MinusCircle className="h-5 w-5" />;
      default:
        return <XCircle className="h-5 w-5" />;
    }
  };

  const getVerdictBadgeVariant = (): "default" | "secondary" | "outline" => {
    switch (verdict) {
      case "excellent":
        return "default";
      case "good":
        return "default";
      case "average":
        return "secondary";
      default:
        return "outline";
    }
  };

  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  const getScoreColor = () => {
    if (overallScore >= 90) return "stroke-emerald-400";
    if (overallScore >= 75) return "stroke-amber-400";
    if (overallScore >= 60) return "stroke-orange-400";
    return "stroke-gray-400";
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <motion.div
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted/30"
          />
          <motion.circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            className={getScoreColor()}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span 
            className="font-serif text-5xl md:text-6xl font-bold tabular-nums"
            data-testid="text-score"
          >
            {displayScore.toFixed(1)}
          </span>
          <span className="text-sm text-muted-foreground">out of 100</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col items-center gap-3"
      >
        <Badge 
          variant={getVerdictBadgeVariant()}
          className={`gap-1.5 px-3 py-1.5 text-sm ${verdict === "excellent" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : ""}`}
          data-testid="badge-verdict"
        >
          {getVerdictIcon()}
          {getVerdictLabel(verdict)}
        </Badge>

        <p className="text-sm text-muted-foreground text-center max-w-xs">
          Your facial proportions have been analyzed across 5 different measurements.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="w-full p-4 rounded-md bg-primary/5 border border-primary/10"
      >
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="text-muted-foreground">Golden Ratio Target</span>
          <span className="font-serif font-semibold text-primary">φ = 1.618</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-sm mt-2">
          <span className="text-muted-foreground">Average Deviation</span>
          <span className="font-mono">
            {(result.measurements.reduce((sum, m) => sum + m.deviation, 0) / result.measurements.length).toFixed(3)}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
