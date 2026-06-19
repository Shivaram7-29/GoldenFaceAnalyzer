import type { LandmarkPoint, Measurement, AnalysisResult, FaceDetectionResult } from "@shared/schema";
import { getVerdict } from "@shared/schema";

const PHI = 1.618033988749895;

function distance(p1: LandmarkPoint, p2: LandmarkPoint): number {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}

function calculateScore(ratio: number): number {
  const deviation = Math.abs(ratio - PHI) / PHI;
  const score = Math.max(0, Math.min(100, 100 - deviation * 100));
  return Math.round(score * 10) / 10;
}

export interface FaceMeasurements {
  faceHeight: number;
  faceWidth: number;
  foreheadToEyes: number;
  eyesToNose: number;
  noseToMouth: number;
  mouthToChin: number;
  eyeDistance: number;
  noseWidth: number;
  mouthWidth: number;
  eyeWidth: number;
}

export function extractFaceMeasurements(landmarks: LandmarkPoint[]): FaceMeasurements {
  const topOfHead = landmarks[10];
  const chin = landmarks[152];
  const leftFace = landmarks[234];
  const rightFace = landmarks[454];
  
  const leftEyeOuter = landmarks[33];
  const rightEyeOuter = landmarks[263];
  const leftEyeInner = landmarks[133];
  const rightEyeInner = landmarks[362];
  
  const noseTip = landmarks[4];
  const noseLeft = landmarks[98];
  const noseRight = landmarks[327];
  
  const mouthLeft = landmarks[61];
  const mouthRight = landmarks[291];
  const upperLip = landmarks[0];
  const lowerLip = landmarks[17];
  
  const foreheadPoint = landmarks[10];
  const eyebrowCenter = landmarks[168];
  const noseBottom = landmarks[2];
  
  return {
    faceHeight: distance(topOfHead, chin),
    faceWidth: distance(leftFace, rightFace),
    foreheadToEyes: distance(foreheadPoint, eyebrowCenter),
    eyesToNose: distance(eyebrowCenter, noseTip),
    noseToMouth: distance(noseTip, upperLip),
    mouthToChin: distance(lowerLip, chin),
    eyeDistance: distance(leftEyeInner, rightEyeInner),
    noseWidth: distance(noseLeft, noseRight),
    mouthWidth: distance(mouthLeft, mouthRight),
    eyeWidth: (distance(leftEyeOuter, leftEyeInner) + distance(rightEyeOuter, rightEyeInner)) / 2,
  };
}

export interface ImageDimensions {
  width: number;
  height: number;
}

export function calculateGoldenRatioAnalysis(
  landmarks: LandmarkPoint[], 
  dimensions?: ImageDimensions
): AnalysisResult {
  const measurements = extractFaceMeasurements(landmarks);
  
  const scaleX = dimensions?.width || 640;
  const scaleY = dimensions?.height || 480;
  const avgScale = (scaleX + scaleY) / 2;
  
  const analysisResults: Measurement[] = [
    {
      name: "Face Height to Width Ratio",
      description: "The ratio of face height (forehead to chin) compared to face width (cheek to cheek). The golden ratio suggests height should be 1.618 times the width.",
      pixelValueA: Math.round(measurements.faceHeight * scaleY),
      pixelValueB: Math.round(measurements.faceWidth * scaleX),
      formula: "Face Height ÷ Face Width",
      calculatedRatio: Math.round((measurements.faceHeight / measurements.faceWidth) * 1000) / 1000,
      goldenRatio: PHI,
      deviation: Math.abs((measurements.faceHeight / measurements.faceWidth) - PHI),
      score: calculateScore(measurements.faceHeight / measurements.faceWidth),
    },
    {
      name: "Eye Spacing Ratio",
      description: "The ratio of the distance between eyes compared to the width of one eye. Ideally, the space between eyes equals the width of one eye.",
      pixelValueA: Math.round(measurements.eyeDistance * scaleX),
      pixelValueB: Math.round(measurements.eyeWidth * scaleX),
      formula: "Eye Distance ÷ Eye Width",
      calculatedRatio: Math.round((measurements.eyeDistance / measurements.eyeWidth) * 1000) / 1000,
      goldenRatio: PHI,
      deviation: Math.abs((measurements.eyeDistance / measurements.eyeWidth) - PHI),
      score: calculateScore(measurements.eyeDistance / measurements.eyeWidth),
    },
    {
      name: "Nose to Mouth Proportion",
      description: "The ratio of nose length to the distance from nose tip to chin. This determines facial thirds harmony.",
      pixelValueA: Math.round(measurements.eyesToNose * scaleY),
      pixelValueB: Math.round((measurements.noseToMouth + measurements.mouthToChin) * scaleY),
      formula: "Eyes-to-Nose ÷ Nose-to-Chin",
      calculatedRatio: Math.round((measurements.eyesToNose / (measurements.noseToMouth + measurements.mouthToChin)) * 1000) / 1000,
      goldenRatio: PHI,
      deviation: Math.abs((measurements.eyesToNose / (measurements.noseToMouth + measurements.mouthToChin)) - PHI),
      score: calculateScore(measurements.eyesToNose / (measurements.noseToMouth + measurements.mouthToChin)),
    },
    {
      name: "Mouth to Nose Width Ratio",
      description: "The ratio of mouth width to nose width. A golden ratio here suggests balanced facial features.",
      pixelValueA: Math.round(measurements.mouthWidth * scaleX),
      pixelValueB: Math.round(measurements.noseWidth * scaleX),
      formula: "Mouth Width ÷ Nose Width",
      calculatedRatio: Math.round((measurements.mouthWidth / measurements.noseWidth) * 1000) / 1000,
      goldenRatio: PHI,
      deviation: Math.abs((measurements.mouthWidth / measurements.noseWidth) - PHI),
      score: calculateScore(measurements.mouthWidth / measurements.noseWidth),
    },
    {
      name: "Lower Face Proportion",
      description: "The ratio of forehead-to-eyes distance compared to nose-to-mouth distance. This measures vertical facial balance.",
      pixelValueA: Math.round(measurements.foreheadToEyes * scaleY),
      pixelValueB: Math.round(measurements.noseToMouth * scaleY),
      formula: "Forehead-to-Eyes ÷ Nose-to-Mouth",
      calculatedRatio: Math.round((measurements.foreheadToEyes / measurements.noseToMouth) * 1000) / 1000,
      goldenRatio: PHI,
      deviation: Math.abs((measurements.foreheadToEyes / measurements.noseToMouth) - PHI),
      score: calculateScore(measurements.foreheadToEyes / measurements.noseToMouth),
    },
  ];
  
  const overallScore = Math.round(
    analysisResults.reduce((sum, m) => sum + m.score, 0) / analysisResults.length * 10
  ) / 10;
  
  return {
    id: crypto.randomUUID(),
    overallScore,
    verdict: getVerdict(overallScore),
    measurements: analysisResults,
    analyzedAt: new Date().toISOString(),
  };
}

export function getMeasurementPoints(landmarks: LandmarkPoint[]): {
  lines: Array<{ from: LandmarkPoint; to: LandmarkPoint; color: string; label: string }>;
  points: Array<{ point: LandmarkPoint; label: string; color: string }>;
} {
  const colors = {
    faceFrame: "#D4AF37",
    eyes: "#FFD700",
    nose: "#DAA520",
    mouth: "#B8860B",
    proportions: "#F0E68C",
  };

  const lines = [
    { from: landmarks[10], to: landmarks[152], color: colors.faceFrame, label: "Face Height" },
    { from: landmarks[234], to: landmarks[454], color: colors.faceFrame, label: "Face Width" },
    { from: landmarks[133], to: landmarks[362], color: colors.eyes, label: "Eye Distance" },
    { from: landmarks[33], to: landmarks[133], color: colors.eyes, label: "Left Eye" },
    { from: landmarks[362], to: landmarks[263], color: colors.eyes, label: "Right Eye" },
    { from: landmarks[98], to: landmarks[327], color: colors.nose, label: "Nose Width" },
    { from: landmarks[61], to: landmarks[291], color: colors.mouth, label: "Mouth Width" },
    { from: landmarks[168], to: landmarks[4], color: colors.proportions, label: "Eyes to Nose" },
    { from: landmarks[4], to: landmarks[0], color: colors.proportions, label: "Nose to Mouth" },
    { from: landmarks[17], to: landmarks[152], color: colors.proportions, label: "Mouth to Chin" },
  ];

  const points = [
    { point: landmarks[10], label: "1", color: colors.faceFrame },
    { point: landmarks[152], label: "2", color: colors.faceFrame },
    { point: landmarks[234], label: "3", color: colors.faceFrame },
    { point: landmarks[454], label: "4", color: colors.faceFrame },
    { point: landmarks[133], label: "5", color: colors.eyes },
    { point: landmarks[362], label: "6", color: colors.eyes },
    { point: landmarks[4], label: "7", color: colors.nose },
    { point: landmarks[61], label: "8", color: colors.mouth },
    { point: landmarks[291], label: "9", color: colors.mouth },
  ];

  return { lines, points };
}
