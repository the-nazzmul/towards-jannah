import type { FatwaCategory, FatwaEntry } from '@/types/content';

/**
 * Fatwa service — skipped in v1 per product decision.
 * Framework ready for curated, licensed content in Phase 4.
 */
export class FatwaService {
  async getCategories(): Promise<FatwaCategory[]> {
    return [];
  }

  async getDailyFatwa(): Promise<FatwaEntry | null> {
    return null;
  }

  async search(_query: string): Promise<FatwaEntry[]> {
    return [];
  }

  async isAvailable(): Promise<boolean> {
    return false;
  }
}

export const fatwaService = new FatwaService();
