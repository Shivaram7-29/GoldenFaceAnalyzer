import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, jsonb, timestamp, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";

// Face Analysis database table for storing user analysis history
export const analyses = pgTable("analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  overallScore: real("overall_score").notNull(),
  verdict: text("verdict").notNull(),
  measurements: jsonb("measurements").notNull(),
  imageDataUrl: text("image_data_url"),
  analyzedAt: timestamp("analyzed_at").defaultNow().notNull(),
});

export const insertAnalysisSchema = createInsertSchema(analyses).omit({
  id: true,
  analyzedAt: true,
});

export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
export type Analysis = typeof analyses.$inferSelect;

// Face Analysis Types (for client-side processing)
export const measurementSchema = z.object({
  name: z.string(),
  description: z.string(),
  pixelValueA: z.number(),
  pixelValueB: z.number(),
  formula: z.string(),
  calculatedRatio: z.number(),
  goldenRatio: z.number().default(1.618),
  deviation: z.number(),
  score: z.number(),
});

export type Measurement = z.infer<typeof measurementSchema>;

export const analysisResultSchema = z.object({
  id: z.string(),
  overallScore: z.number(),
  verdict: z.enum(["excellent", "good", "average", "below_average"]),
  measurements: z.array(measurementSchema),
  analyzedAt: z.string(),
  imageDataUrl: z.string().optional(),
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;

// Facial landmark point type
export const landmarkPointSchema = z.object({
  x: z.number(),
  y: z.number(),
  z: z.number().optional(),
});

export type LandmarkPoint = z.infer<typeof landmarkPointSchema>;

// Face detection result
export const faceDetectionResultSchema = z.object({
  landmarks: z.array(landmarkPointSchema),
  boundingBox: z.object({
    x: z.number(),
    y: z.number(),
    width: z.number(),
    height: z.number(),
  }).optional(),
});

export type FaceDetectionResult = z.infer<typeof faceDetectionResultSchema>;

// Score verdict helper
export function getVerdict(score: number): "excellent" | "good" | "average" | "below_average" {
  if (score >= 90) return "excellent";
  if (score >= 75) return "good";
  if (score >= 60) return "average";
  return "below_average";
}

export function getVerdictLabel(verdict: string): string {
  switch (verdict) {
    case "excellent": return "Excellent! Very Close to Golden Ratio";
    case "good": return "Good Facial Proportions";
    case "average": return "Average Proportions";
    case "below_average": return "Below Average";
    default: return "";
  }
}

export function getVerdictColor(verdict: string): string {
  switch (verdict) {
    case "excellent": return "text-emerald-400";
    case "good": return "text-amber-400";
    case "average": return "text-orange-400";
    case "below_average": return "text-gray-400";
    default: return "text-muted-foreground";
  }
}
