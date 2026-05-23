import { CurrentUser } from 'src/types/current-user.interface';
import { Injury } from './injury.entity';

export interface IInjuryRepository {
  create(injury: Injury): Promise<Injury>;
  update(id: string, injury: Partial<Injury>): Promise<Injury>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Injury[];
    pageCount: number;
    minor: number;
    moderate: number;
    severe: number;
  }>;
  findById(id: string): Promise<Injury | null>;
  findByIds(ids: string[]): Promise<Injury[]>;
  findByUserId(userId: string): Promise<Injury[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteInjuryDocuments(id: string, documents: string[]): Promise<void>;
}

export const INJURY_REPOSITORY = Symbol('IInjuryRepository');
