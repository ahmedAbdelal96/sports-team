import { Club } from './club.entity';

export interface IClubRepository {
  create(club: Club): Promise<Club>;
  update(id: string, club: Partial<Club>): Promise<Club>;
  findAll(query: any): Promise<{
    data: Club[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Club | null>;
  findByName(name: string): Promise<Club | null>;
  findByIds(ids: string[]): Promise<Club[]>;
  canDeleteClub(id: string): Promise<boolean>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteClubLogo(id: string): Promise<void>;
}

export const CLUB_REPOSITORY = Symbol('IClubRepository');
