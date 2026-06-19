import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChevronDown, ChevronUp, Ruler, Calculator, Target, TrendingUp } from "lucide-react";
import { useState } from "react";
import type { Measurement } from "@shared/schema";

interface MeasurementCardsProps {
  measurements: Measurement[];
}

export function MeasurementCards({ measurements }: MeasurementCardsProps) {
  return (
    <div className="mt-8 space-y-6">
      <div className="text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-2">
          Detailed Measurements
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Breakdown of each facial proportion analyzed, showing pixel measurements, 
          calculated ratios, and how they compare to the golden ratio (1.618).
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {measurements.map((measurement, index) => (
          <motion.div
            key={measurement.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <MeasurementCard measurement={measurement} index={index} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

interface MeasurementCardProps {
  measurement: Measurement;
  index: number;
}

function MeasurementCard({ measurement, index }: MeasurementCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-400";
    if (score >= 75) return "text-amber-400";
    if (score >= 60) return "text-orange-400";
    return "text-gray-400";
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return "bg-emerald-400";
    if (score >= 75) return "bg-amber-400";
    if (score >= 60) return "bg-orange-400";
    return "bg-gray-400";
  };

  const getScoreBadgeVariant = (score: number): "default" | "secondary" | "outline" => {
    if (score >= 75) return "default";
    if (score >= 60) return "secondary";
    return "outline";
  };

  return (
    <Card className="overflow-hidden" data-testid={`card-measurement-${index}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base font-semibold leading-tight">
            {measurement.name}
          </CardTitle>
          <Badge 
            variant={getScoreBadgeVariant(measurement.score)}
            className={`shrink-0 ${measurement.score >= 90 ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : ""}`}
          >
            {measurement.score.toFixed(1)}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Score</span>
            <span className={`font-medium ${getScoreColor(measurement.score)}`}>
              {measurement.score.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${getProgressColor(measurement.score)}`}
              style={{ width: `${measurement.score}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="p-2 rounded-md bg-muted/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Calculator className="h-3.5 w-3.5" />
              <span className="text-xs">Calculated</span>
            </div>
            <span className="font-mono font-medium">{measurement.calculatedRatio}</span>
          </div>
          <div className="p-2 rounded-md bg-primary/5 border border-primary/10">
            <div className="flex items-center gap-1.5 text-primary/70 mb-1">
              <Target className="h-3.5 w-3.5" />
              <span className="text-xs">Golden Ratio</span>
            </div>
            <span className="font-mono font-medium text-primary">{measurement.goldenRatio}</span>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full py-2 text-sm text-muted-foreground hover-elevate active-elevate-2 rounded-md px-2 -mx-2"
          data-testid={`button-expand-measurement-${index}`}
        >
          <span>View Details</span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3 pt-2 border-t border-border"
          >
            <p className="text-sm text-muted-foreground">
              {measurement.description}
            </p>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Ruler className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Measurements:</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="p-2 rounded-md bg-muted/30">
                  <span className="text-muted-foreground">Value A: </span>
                  <span className="font-mono">{measurement.pixelValueA}px</span>
                </div>
                <div className="p-2 rounded-md bg-muted/30">
                  <span className="text-muted-foreground">Value B: </span>
                  <span className="font-mono">{measurement.pixelValueB}px</span>
                </div>
              </div>
            </div>

            <div className="p-2 rounded-md bg-muted/30">
              <div className="flex items-center gap-2 text-sm mb-1">
                <Calculator className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Formula:</span>
              </div>
              <code className="text-sm font-mono">{measurement.formula}</code>
            </div>

            <div className="flex items-center justify-between text-sm p-2 rounded-md bg-muted/30">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Deviation:</span>
              </div>
              <span className="font-mono">{measurement.deviation.toFixed(4)}</span>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
