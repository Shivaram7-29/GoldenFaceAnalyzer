import { type AnalysisResult, analyses, type InsertAnalysis, type Analysis } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  saveAnalysis(analysis: InsertAnalysis): Promise<Analysis>;
  getAnalysis(id: string): Promise<Analysis | undefined>;
  getRecentAnalyses(limit?: number): Promise<Analysis[]>;
  getUserAnalyses(userId: string, limit?: number): Promise<Analysis[]>;
  deleteAnalysis(id: string, userId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async saveAnalysis(analysis: InsertAnalysis): Promise<Analysis> {
    const [result] = await db.insert(analyses).values(analysis).returning();
    return result;
  }

  async getAnalysis(id: string): Promise<Analysis | undefined> {
    const [result] = await db.select().from(analyses).where(eq(analyses.id, id));
    return result;
  }

  async getRecentAnalyses(limit: number = 10): Promise<Analysis[]> {
    return await db
      .select()
      .from(analyses)
      .orderBy(desc(analyses.analyzedAt))
      .limit(limit);
  }

  async getUserAnalyses(userId: string, limit: number = 50): Promise<Analysis[]> {
    return await db
      .select()
      .from(analyses)
      .where(eq(analyses.userId, userId))
      .orderBy(desc(analyses.analyzedAt))
      .limit(limit);
  }

  async deleteAnalysis(id: string, userId: string): Promise<boolean> {
    const [deleted] = await db
      .delete(analyses)
      .where(eq(analyses.id, id))
      .returning();
    return !!deleted;
  }
}

export const storage = new DatabaseStorage();
