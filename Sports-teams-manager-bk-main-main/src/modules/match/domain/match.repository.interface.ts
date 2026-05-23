import { CurrentUser } from 'src/types/current-user.interface';
import { Match } from './match.entity';

export interface IMatchRepository {
  create(match: Match): Promise<Match>;
  update(id: string, match: Partial<Match>): Promise<Match>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Match[];
    pageCount: number;
    winCount: number;
    loseCount: number;
    drawCount: number;
    totalCount: number;
  }>;
  findById(id: string): Promise<Match | null>;
  findByIds(ids: string[]): Promise<Match[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteMatchDocuments(id: string, documents: string[]): Promise<void>;
}

export const MATCH_REPOSITORY = Symbol('IMatchRepository');
