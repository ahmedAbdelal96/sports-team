import { Season } from './season.entity';

export interface ISeasonRepository {
  create(season: Season): Promise<Season>;
  update(id: string, season: Partial<Season>): Promise<Season>;
  findAll(query: any): Promise<{
    data: Season[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Season | null>;
  findCurrentSeason(): Promise<Season | null>;
  findByName(name: string): Promise<Season | null>;
  findByIds(ids: string[]): Promise<Season[]>;
  findBetweenDates(startDate: Date, endDate: Date): Promise<Season[]>;
  canDeleteSeason(id: string): Promise<boolean>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
}

export const SEASON_REPOSITORY = Symbol('ISeasonRepository');
