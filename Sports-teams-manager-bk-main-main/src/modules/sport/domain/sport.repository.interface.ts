import { Sport } from './sport.entity';

export interface ISportRepository {
  create(sport: Sport): Promise<Sport>;
  update(id: string, sport: Partial<Sport>): Promise<Sport>;
  findAll(query: any): Promise<{
    data: Sport[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Sport | null>;
  findByName(name: string): Promise<Sport | null>;
  findByIds(ids: string[]): Promise<Sport[]>;
  canDeleteSport(id: string): Promise<boolean>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteSportLogo(id: string): Promise<void>;
}

export const SPORTS_REPOSITORY = Symbol('ISportsRepository');
