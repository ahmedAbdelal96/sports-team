import { CurrentUser } from 'src/types/current-user.interface';
import { League } from './league.entity';

export interface ILeagueRepository {
  create(league: League): Promise<League>;
  update(id: string, league: Partial<League>): Promise<League>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: League[];
    pageCount: number;
    localCount: number;
    globalCount: number;
  }>;
  findById(id: string): Promise<League | null>;
  canDelete(id: string): Promise<boolean>;
  findByIds(ids: string[]): Promise<League[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
}

export const LEAGUE_REPOSITORY = Symbol('ILeagueRepository');
