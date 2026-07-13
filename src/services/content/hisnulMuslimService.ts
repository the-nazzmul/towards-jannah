import type { HisnulMuslimCategory, HisnulMuslimItem } from '@/types/content';

/** Hisnul Muslim — framework for Phase 2 (full text embedded offline) */
export class HisnulMuslimService {
  async getCategories(): Promise<HisnulMuslimCategory[]> {
    return [];
  }

  async getItemsByCategory(_categoryId: string): Promise<HisnulMuslimItem[]> {
    return [];
  }

  async search(_query: string): Promise<HisnulMuslimItem[]> {
    return [];
  }
}

export const hisnulMuslimService = new HisnulMuslimService();
